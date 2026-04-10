// Elementos del DOM
const chatBody = document.getElementById("chatBody");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatCard = document.querySelector(".chat-card");
const resetChat = document.getElementById("resetChat");
const toggleChat = document.getElementById("toggleChat");
const toggleShortcuts = document.getElementById("toggleShortcuts");
const shortcutPanel = document.getElementById("shortcutPanel");
const openPromptEditor = document.getElementById("openPromptEditor");
const promptModal = document.getElementById("promptModal");
const closePromptEditor = document.getElementById("closePromptEditor");
const cancelPrompt = document.getElementById("cancelPrompt");
const clearPrompt = document.getElementById("clearPrompt");
const savePrompt = document.getElementById("savePrompt");
const promptInput = document.getElementById("promptInput");
const promptCounter = document.getElementById("promptCounter");
const promptState = document.getElementById("promptState");
const chatSubtitle = document.querySelector(".chat-subtitle");
const sendButton = document.querySelector(".send-btn");
const quickButtons = document.querySelectorAll("[data-prompt]");

// Constantes
const PROMPT_STORAGE_KEY = "feria-chatbot-prompt-v1";
const PROMPT_MAX_LENGTH = 20000;
const USER_NAME_STORAGE_KEY = "feria-user-name-v1";

const API_BASE_URL = (() => {
  if (typeof window.CHATBOT_API_BASE_URL === "string" && window.CHATBOT_API_BASE_URL.trim()) {
    return window.CHATBOT_API_BASE_URL.trim().replace(/\/$/, "");
  }
  return "http://localhost:3000";
})();

const API_HEALTH_URL = `${API_BASE_URL}/api/health`;
const API_CHAT_URL = `${API_BASE_URL}/api/chat`;

// Variables globales
let assistantPrompt = "";
let assistantPromptProfile = null;
let apiReady = null;
let conversationHistory = [];
let sessionToken = 0;

const replyBrain = {
  recentReplies: [],
  recentReplySet: new Set(),
  maxRecentReplies: 60
};

const conversationMemory = {
  topic: null,
  detail: null
};

// Funciones de utilidad
function timeStamp() {
  return new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s?]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function scrollToBottom() {
  const stream = document.getElementById("chatStream");
  stream.scrollTop = stream.scrollHeight;
}

function setComposerBusy(isBusy) {
  chatInput.disabled = isBusy;
  sendButton.disabled = isBusy;
  sendButton.setAttribute("aria-busy", String(isBusy));
}

function updateConnectionStatus() {
  if (!chatSubtitle) return;
  
  if (apiReady === true) {
    chatSubtitle.textContent = "IA en vivo";
  } else if (apiReady === false) {
    chatSubtitle.textContent = "Modo local disponible";
  } else {
    chatSubtitle.textContent = "Verificando IA...";
  }
}

function setShortcutsOpen(isOpen) {
  chatCard.classList.toggle("shortcuts-open", isOpen);
  toggleShortcuts.textContent = isOpen ? "✕" : "☰";
  toggleShortcuts.setAttribute("aria-expanded", String(isOpen));
  toggleShortcuts.setAttribute("aria-label", isOpen ? "Ocultar accesos rápidos" : "Mostrar accesos rápidos");
  shortcutPanel.setAttribute("aria-hidden", String(!isOpen));
}

function appendMessage(role, text, options = {}) {
  const message = document.createElement("div");
  message.className = `message ${role}`;

  if (options.typing) {
    message.classList.add("typing");
  }

  const content = document.createElement("div");
  if (options.typing) {
    const indicator = document.createElement("span");
    indicator.className = "thinking-indicator";

    const label = document.createElement("span");
    label.className = "thinking-label";
    label.textContent = options.thinkingText || "Pensando";

    const dots = document.createElement("span");
    dots.className = "thinking-dots";

    for (let index = 0; index < 3; index += 1) {
      const dot = document.createElement("span");
      dot.className = "thinking-dot";
      dots.appendChild(dot);
    }

    const time = document.createElement("span");
    time.className = "thinking-time";
    time.textContent = options.thinkingTimeText || "0.0 s";

    indicator.append(label, dots, time);
    content.appendChild(indicator);
  } else {
    content.textContent = text;
  }

  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = `${role === "bot" ? "Asistente IA" : "Tú"} · ${timeStamp()}`;

  message.append(content, meta);
  chatMessages.appendChild(message);
  scrollToBottom();
  return message;
}

function resetConversation() {
  sessionToken += 1;
  conversationHistory = [];
  setComposerBusy(false);
  chatInput.value = "";
  chatMessages.innerHTML = "";
  
  const initialMessages = [
    { role: "bot", text: "Hola. Soy el asistente de la Feria Digital Agropecuaria 😊" },
    { role: "bot", text: "Puedo ayudarte con cultivos, consejos del campo, café, preguntas frecuentes y también charlar de cualquier tema 💬" }
  ];
  
  initialMessages.forEach(({ role, text }) => appendMessage(role, text));
}

function getBotReply(input) {
  // Usar el cerebro completo del chatbot
  return getBotReplyWithBrain(input);
}

async function sendMessage(text) {
  const session = sessionToken;
  
  appendMessage("user", text);
  conversationHistory.push({ role: "user", content: text });
  
  const typingMessage = appendMessage("bot", "", { typing: true, thinkingText: "Pensando" });
  setComposerBusy(true);
  
  // Simular tiempo de pensamiento
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const reply = getBotReply(text);
  
  if (session !== sessionToken) return;
  
  // Actualizar mensaje
  const content = typingMessage.querySelector("div");
  if (content) {
    content.textContent = reply;
  }
  typingMessage.classList.remove("typing");
  
  conversationHistory.push({ role: "assistant", content: reply });
  setComposerBusy(false);
}

// Event Listeners
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  
  const text = chatInput.value.trim();
  if (!text) return;
  
  chatInput.value = "";
  sendMessage(text);
});

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = button.getAttribute("data-prompt");
    if (!prompt) return;
    
    chatInput.value = "";
    chatInput.focus();
    sendMessage(prompt);
    setShortcutsOpen(false);
  });
});

toggleShortcuts.addEventListener("click", () => {
  const isOpen = !chatCard.classList.contains("shortcuts-open");
  setShortcutsOpen(isOpen);
});

resetChat.addEventListener("click", resetConversation);

toggleChat.addEventListener("click", () => {
  chatBody.classList.toggle("collapsed");
  toggleChat.textContent = chatBody.classList.contains("collapsed") ? "+" : "−";
  toggleChat.setAttribute("aria-label", chatBody.classList.contains("collapsed") ? "Expandir chat" : "Minimizar chat");
  
  if (chatBody.classList.contains("collapsed")) {
    setShortcutsOpen(false);
  }
});

// Inicialización
resetConversation();
updateConnectionStatus();
setShortcutsOpen(false);
scrollToBottom();
chatInput.focus();
