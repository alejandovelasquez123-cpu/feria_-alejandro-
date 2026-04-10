// ============================================
// CEREBRO DEL CHATBOT - LÓGICA COMPLETA
// ============================================

// Constantes de triggers
const GREETING_TRIGGERS = [
  "hola", "buenas", "hey", "saludos", "ola", "buenos dias", "buen dia",
  "buenas tardes", "buenas noches", "que mas", "que hubo", "quiubo",
  "todo bien", "parce", "bacano"
];

const RECIPE_TRIGGERS = [
  "receta", "recetas", "preparar", "preparo", "prepara", "ingredientes",
  "paso a paso", "como hacer", "como preparo", "como se hace", "cocinar",
  "cocina", "tinto", "cafe con leche", "cafe filtrado", "cafe helado",
  "aguapanela", "chocolate caliente", "arepa", "arepa de choclo",
  "huevos pericos", "platanos maduros", "pan de yuca", "sancocho",
  "calentado", "mazamorra", "jugo", "batido", "postre", "postres",
  "natilla", "flan", "tres leches", "merengon", "brownie", "gelatina",
  "mascarilla", "mascarillas", "piel", "rostro", "cara", "facial", "acne",
  "aromatica", "aromaticas", "infusion", "infusiones", "tisana",
  "manzanilla", "hierbabuena", "jengibre", "cidron"
];

const LEGEND_TRIGGERS = [
  "mito", "mitos", "leyenda", "leyendas", "historia", "historias",
  "relato", "relatos", "cuento", "cuentos", "folclor", "folklore",
  "tradicion", "tradiciones", "espanto", "espantos", "misterio", "misterios",
  "patasola", "mohan", "madremonte", "llorona", "sombreron",
  "hombre caiman", "candileja", "duende", "jinete sin cabeza",
  "mano peluda", "tunda", "muelona", "poira"
];

const CONTEXT_TRIGGERS = [
  "contexto", "contextualiza", "explica", "explicame", "explicacion",
  "que es", "que son", "para que sirve", "para que sirven",
  "de que trata", "de que se trata", "como funciona", "fundamento",
  "fundamentos", "base", "bases", "origen", "origenes", "detalle",
  "detallado", "informacion sobre", "en que consiste", "significa", "significado"
];

// Biblioteca de recetas
const recipeLibrary = {
  cafeTinto: {
    title: "Café tinto tradicional",
    ingredients: [
      "1 taza de agua",
      "1 a 2 cucharadas de café molido",
      "Azúcar o panela al gusto",
      "Colador, greca o filtro"
    ],
    steps: [
      "Calienta el agua hasta que esté muy caliente, sin necesidad de hervir de más.",
      "Agrega el café molido al filtro o a la greca.",
      "Vierte el agua poco a poco para que el café saque bien su sabor.",
      "Deja reposar de 3 a 5 minutos y cuela si hace falta.",
      "Sírvelo caliente y endulza solo si te gusta."
    ],
    tip: "Si quieres un sabor más suave, usa menos café; si lo quieres más fuerte, aumenta un poco la cantidad."
  },
  aguapanela: {
    title: "Aguapanela caliente",
    ingredients: [
      "2 tazas de agua",
      "1 trozo de panela",
      "Limón opcional",
      "Canela opcional"
    ],
    steps: [
      "Calienta el agua en una olla.",
      "Agrega la panela y revuelve hasta que se disuelva.",
      "Si te gusta, añade canela o un poco de limón.",
      "Deja reposar un momento y sirve caliente.",
      "Puedes tomarla sola o acompañar el desayuno."
    ],
    tip: "Es una receta sencilla, económica y muy usada en el campo."
  },
  arepaQueso: {
    title: "Arepa con queso",
    ingredients: [
      "2 tazas de harina de maíz precocida",
      "Agua tibia",
      "Sal al gusto",
      "Queso rallado o en trozos",
      "Mantequilla opcional"
    ],
    steps: [
      "Mezcla la harina de maíz con agua y sal hasta formar una masa suave.",
      "Agrega un poco de queso a la masa si quieres más sabor.",
      "Forma las arepas del tamaño que prefieras.",
      "Cocínalas en sartén o plancha por ambos lados hasta que doren.",
      "Ábrelas y rellénalas con más queso o mantequilla."
    ],
    tip: "Quedan mejores si la masa no se seca demasiado."
  }
};

// Biblioteca de leyendas
const legendLibrary = {
  patasola: {
    title: "La Patasola",
    region: "Montes y trochas del campo",
    story: "Cuentan que fue una mujer hermosa que, por una traición, terminó convertida en un ser de una sola pierna. Sale en caminos solitarios y a veces se muestra amable para atraer a los viajeros antes de asustarlos.",
    lesson: "La leyenda recuerda caminar con prudencia y respetar el monte."
  },
  mohan: {
    title: "El Mohán",
    region: "Ríos, quebradas y lagunas",
    story: "Dicen que vive cerca del agua, peina su cabellera y cuida los peces y los secretos del río. A veces enreda a quienes pescan sin respeto o se acercan demasiado confiados a la orilla.",
    lesson: "Enseña a cuidar los ríos y a no abusar de la naturaleza."
  },
  madremonte: {
    title: "La Madremonte",
    region: "Montes, selvas y caminos verdes",
    story: "La describen como una guardiana del bosque, cubierta de hojas y musgo. Cuando alguien tala sin medida o destruye el monte, ella aparece para defender la naturaleza y poner orden.",
    lesson: "Recuerda respetar los árboles, el agua y el equilibrio del campo."
  },
  llorona: {
    title: "La Llorona",
    region: "Riberas, caminos y pueblos",
    story: "Se cuenta que una mujer vaga de noche llorando por sus hijos. Su llanto se oye lejos y hace que mucha gente se detenga a mirar con miedo, sobre todo cerca de los ríos.",
    lesson: "Habla del dolor, de las decisiones trágicas y del peso de la memoria."
  }
};

// Consejos por cultivo
const cropAdvice = {
  cafe: [
    "Para el café, te conviene cuidar la sombra, revisar la humedad del suelo y hacer podas suaves para mantener la planta vigorosa.",
    "Un café de buena calidad empieza con granos maduros, buen secado y una revisión constante de plagas o enfermedades.",
    "Si quieres mejorar el café, lleva control del riego, la fertilización y la limpieza del grano después de la cosecha."
  ],
  cacao: [
    "En cacao, la sombra moderada, la humedad controlada y la fermentación correcta hacen una gran diferencia.",
    "Te recomiendo revisar el árbol con frecuencia para detectar hongos, exceso de agua o frutos dañados.",
    "Un buen cacao nace de una cosecha oportuna y de un secado cuidadoso para conservar aroma y calidad."
  ],
  platano: [
    "En plátano conviene revisar el drenaje del terreno, cuidar el agua y vigilar plagas como el picudo.",
    "Si el plátano va a producir bien, ayuda mucho mantener una buena nutrición y cortar hojas dañadas a tiempo.",
    "Una parcela de plátano sana necesita observación constante, limpieza alrededor de las matas y cosecha en el punto justo."
  ],
  aguacate: [
    "Para el aguacate, el riego parejo, la poda y la revisión de frutos ayudan a que el árbol no se cargue de más.",
    "Te recomiendo cuidar el suelo y vigilar plagas, porque el aguacate responde mucho a un manejo ordenado.",
    "Si quieres buen aguacate, procura una buena floración, frutos sanos y cosecha en el momento adecuado."
  ],
  mango: [
    "En mango ayuda mucho una poda a tiempo, buena exposición al sol y cosecha cuando el fruto ya está en su punto.",
    "Conviene revisar la floración y el estado del árbol para detectar plagas o ramas secas.",
    "Si cuidas el árbol, el mango te puede dar fruta de mejor tamaño, sabor y calidad."
  ]
};

const fieldAdvice = [
  "Un buen consejo del campo es observar el suelo, cuidar el agua y revisar las plantas con frecuencia para detectar cambios a tiempo.",
  "En el campo conviene planear la siembra según el clima, hacer rotación de cultivos y no olvidar el control de plagas.",
  "Si trabajas la tierra, te sirve llevar registro de riego, fertilización y cosecha para mejorar cada temporada."
];

const faqAdvice = [
  "Preguntas frecuentes: inscripción, contacto, cultivos, consejos del campo y ayuda humana. Si quieres, dime cuál te interesa.",
  "Puedo responder dudas rápidas sobre la feria, los cultivos, la inscripción y la forma de contacto.",
  "Si no sabes por dónde empezar, pregúntame por inscripción, contacto, café o consejos del campo."
];

const humanHandoff = [
  "Si prefieres hablar con una persona, escribe al correo alejitaflorez2014@gmail.com o al WhatsApp +57 3102488861 que aparecen en Contacto.",
  "Puedo orientarte, pero si quieres atención humana puedes usar el correo alejitaflorez2014@gmail.com o el WhatsApp +57 3102488861.",
  "Cuando necesites una respuesta humana, la mejor ruta es la sección Contacto del sitio principal o escribir directamente al WhatsApp."
];

// Funciones del cerebro
function rememberReply(reply) {
  const normalized = normalizeText(reply);
  if (!normalized || replyBrain.recentReplySet.has(normalized)) return;
  
  replyBrain.recentReplies.push(normalized);
  replyBrain.recentReplySet.add(normalized);
  
  while (replyBrain.recentReplies.length > replyBrain.maxRecentReplies) {
    const removed = replyBrain.recentReplies.shift();
    if (removed) replyBrain.recentReplySet.delete(removed);
  }
}

function chooseResponse(options) {
  if (!options.length) return "";
  
  const cleanedOptions = options.map((option) => String(option || "").trim()).filter(Boolean);
  if (!cleanedOptions.length) return "";
  
  const unusedOptions = cleanedOptions.filter((option) => !replyBrain.recentReplySet.has(normalizeText(option)));
  const pool = unusedOptions.length ? unusedOptions : cleanedOptions;
  const index = Math.floor(Math.random() * pool.length);
  const selected = pool[index];
  rememberReply(selected);
  return selected;
}

function pickResponse(options, seed) {
  return styleReply(chooseResponse(options), seed);
}

function formatRecipeCard(recipe) {
  const ingredients = recipe.ingredients.map((item) => `- ${item}`).join("\n");
  const steps = recipe.steps.map((step, index) => `${index + 1}. ${step}`).join("\n");
  
  return [
    recipe.title,
    "",
    "Ingredientes:",
    ingredients,
    "",
    "Paso a paso:",
    steps,
    "",
    `Tip final: ${recipe.tip}`
  ].join("\n");
}

function formatLegendCard(legend) {
  return [
    legend.title,
    "",
    `Donde se cuenta: ${legend.region}`,
    "",
    "Historia:",
    legend.story,
    "",
    `Mensaje: ${legend.lesson}`
  ].join("\n");
}

function buildRecipeReply(seed) {
  const text = normalizeText(seed);
  const allRecipes = Object.values(recipeLibrary);
  
  if (containsAny(text, ["cafe", "café", "tinto"])) {
    return formatRecipeCard(recipeLibrary.cafeTinto);
  }
  
  if (containsAny(text, ["aguapanela", "panela"])) {
    return formatRecipeCard(recipeLibrary.aguapanela);
  }
  
  if (containsAny(text, ["arepa", "queso"])) {
    return formatRecipeCard(recipeLibrary.arepaQueso);
  }
  
  return chooseResponse(allRecipes.map(formatRecipeCard));
}

function buildLegendReply(seed) {
  const text = normalizeText(seed);
  const allLegends = Object.values(legendLibrary);
  
  if (containsAny(text, ["patasola"])) {
    return formatLegendCard(legendLibrary.patasola);
  }
  
  if (containsAny(text, ["mohan"])) {
    return formatLegendCard(legendLibrary.mohan);
  }
  
  if (containsAny(text, ["madremonte"])) {
    return formatLegendCard(legendLibrary.madremonte);
  }
  
  if (containsAny(text, ["llorona"])) {
    return formatLegendCard(legendLibrary.llorona);
  }
  
  return chooseResponse(allLegends.map(formatLegendCard));
}

function buildGreetingReply(seed) {
  const text = normalizeText(seed);
  
  const greetings = [
    "Hola, qué bueno verte por aquí. Cuéntame qué necesitas y lo miramos juntos paso a paso.",
    "Buenas, por aquí estoy listo para ayudarte. Dime el tema y arrancamos de una.",
    "Hey, qué más pues. Te leo y te respondo sin tanto rodeo.",
    "Hola, hola. Vamos mirando eso con calma y de forma clara.",
    "Saludos, parce. Si quieres, empezamos por lo más urgente."
  ];
  
  if (containsAny(text, ["como estas", "como vas", "que tal"])) {
    return chooseResponse([
      "Voy bien, gracias. Y tú, ¿cómo vas con todo?",
      "Todo en orden por aquí. Si quieres, me cuentas en qué te ayudo.",
      "Bien y con energía. Dime qué tema quieres resolver."
    ]);
  }
  
  return chooseResponse(greetings);
}

function buildHelpfulReply(seed) {
  const text = normalizeText(seed);
  
  if (containsAny(text, ["campo", "agricultura", "siembra", "cosecha"])) {
    return chooseResponse([
      "En el campo, lo más importante es revisar suelo, agua y sanidad de la planta al mismo tiempo. Si uno de esos puntos falla, la producción lo siente rápido.",
      "Para un buen manejo del campo te conviene observar hojas, humedad y plagas antes de que el problema avance.",
      "Un consejo práctico para la finca es no esperar a que el problema se vea grande. Revisa el terreno seguido."
    ]);
  }
  
  if (containsAny(text, ["cafe", "café"])) {
    return chooseResponse(cropAdvice.cafe);
  }
  
  if (containsAny(text, ["cacao"])) {
    return chooseResponse(cropAdvice.cacao);
  }
  
  if (containsAny(text, ["platano", "plátano"])) {
    return chooseResponse(cropAdvice.platano);
  }
  
  if (containsAny(text, ["aguacate"])) {
    return chooseResponse(cropAdvice.aguacate);
  }
  
  if (containsAny(text, ["mango"])) {
    return chooseResponse(cropAdvice.mango);
  }
  
  if (containsAny(text, ["ayuda", "help"])) {
    return chooseResponse([
      "Puedo ayudarte con cultivos, consejos del campo, café, preguntas frecuentes y también conversar de temas cotidianos.",
      "Estoy listo para responder dudas prácticas y también para charlar contigo con un tono más natural.",
      "Puedo darte orientación útil, comparar opciones y ayudarte a aterrizar ideas."
    ]);
  }
  
  if (containsAny(text, ["consejo", "sugerencia", "recomendacion"])) {
    return chooseResponse([
      "De una. Si me cuentas las opciones, te ayudo a ordenarlas por costo, tiempo, riesgo y resultado.",
      "Claro. Dame el contexto y te respondo con una recomendación bien aterrizada.",
      "Si quieres, lo revisamos: me dices la situación, yo la desarmo y te doy una respuesta concreta."
    ]);
  }
  
  return chooseResponse([
    "De una. Si me das un poco más de contexto, te respondo con una idea clara, un ejemplo y una recomendación práctica.",
    "Puedo ayudarte mejor si me cuentas el objetivo o la situación exacta.",
    "Vamos paso a paso: dime qué necesitas y te lo aterrizo sin vueltas.",
    "También puedo seguir por otro camino si prefieres: consejos, historia, receta, charla casual o ayuda práctica."
  ]);
}

function pickReplyEmoji(seed, reply) {
  const text = normalizeText(`${seed} ${reply}`);
  
  if (containsAny(text, ["triste", "tristeza", "miedo", "preocup", "ansied"])) {
    return ["💛", "🫂", "🌷"][Math.floor(Math.random() * 3)];
  }
  
  if (containsAny(text, ["campo", "agric", "siembra", "cosecha", "cultivo"])) {
    return ["🌱", "🚜", "🌾"][Math.floor(Math.random() * 3)];
  }
  
  if (containsAny(text, ["cafe", "café", "cacao", "platano", "aguacate", "mango"])) {
    return ["☕", "🌿", "🍃"][Math.floor(Math.random() * 3)];
  }
  
  if (containsAny(text, ["gracias", "hola", "buenas", "feliz", "alegr"])) {
    return ["😊", "✨", "👋"][Math.floor(Math.random() * 3)];
  }
  
  return ["😊", "🙂", "✨", "💬"][Math.floor(Math.random() * 4)];
}

function ensureReplyEmoji(reply, seed) {
  const text = String(reply || "").trim();
  if (!text) return pickReplyEmoji(seed, text);
  
  if (/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]$/u.test(text)) {
    return text;
  }
  
  return `${text} ${pickReplyEmoji(seed, text)}`;
}

function styleReply(reply, seed) {
  let output = String(reply || "").trim();
  
  if (!output || output.length < 70) {
    output = buildHelpfulReply(seed || output);
  }
  
  return ensureReplyEmoji(output, seed || output);
}

function rememberTopic(topic, detail = null) {
  conversationMemory.topic = topic;
  conversationMemory.detail = detail;
}

// Función principal del cerebro
function getBotReplyWithBrain(input) {
  const text = normalizeText(input);
  
  if (!text) {
    return "Escríbeme cualquier cosa y seguimos la charla.";
  }
  
  if (containsAny(text, CONTEXT_TRIGGERS)) {
    rememberTopic("context");
    return styleReply("Puedo explicarte cualquier tema con orden y contexto. Dime qué quieres entender mejor.", text);
  }
  
  if (containsAny(text, GREETING_TRIGGERS)) {
    rememberTopic("general");
    return styleReply(buildGreetingReply(text), text);
  }
  
  if (containsAny(text, ["como estas", "como vas", "que tal"])) {
    rememberTopic("general");
    return styleReply(buildGreetingReply(text), text);
  }
  
  if (containsAny(text, RECIPE_TRIGGERS)) {
    rememberTopic("recipes");
    return styleReply(buildRecipeReply(text), text);
  }
  
  if (containsAny(text, LEGEND_TRIGGERS)) {
    rememberTopic("legend");
    return styleReply(buildLegendReply(text), text);
  }
  
  if (containsAny(text, ["gracias", "muchas gracias"])) {
    rememberTopic("general");
    return pickResponse([
      "Con gusto. Si quieres, seguimos con otra duda.",
      "Para eso estoy. Si te nace, me cuentas el siguiente tema.",
      "Encantado de ayudarte."
    ], text);
  }
  
  if (containsAny(text, ["preguntas frecuentes", "faq"])) {
    rememberTopic("faq");
    return pickResponse(faqAdvice, text);
  }
  
  if (containsAny(text, ["hablar con una persona", "contacto humano", "persona real"])) {
    rememberTopic("human");
    return pickResponse(humanHandoff, text);
  }
  
  if (containsAny(text, ["campo", "agricultura", "siembra", "cosecha"])) {
    rememberTopic("campo");
    return pickResponse(fieldAdvice, text);
  }
  
  if (containsAny(text, ["cafe", "café"])) {
    rememberTopic("cafe");
    return pickResponse(cropAdvice.cafe, text);
  }
  
  if (containsAny(text, ["cacao"])) {
    rememberTopic("cacao");
    return pickResponse(cropAdvice.cacao, text);
  }
  
  if (containsAny(text, ["platano", "plátano"])) {
    rememberTopic("platano");
    return pickResponse(cropAdvice.platano, text);
  }
  
  if (containsAny(text, ["aguacate"])) {
    rememberTopic("aguacate");
    return pickResponse(cropAdvice.aguacate, text);
  }
  
  if (containsAny(text, ["mango"])) {
    rememberTopic("mango");
    return pickResponse(cropAdvice.mango, text);
  }
  
  if (containsAny(text, ["inscrip", "registro"])) {
    rememberTopic("faq");
    return pickResponse([
      "Para inscribirte, completa el formulario del sitio principal con nombre, edad y contacto.",
      "La inscripción se hace desde el formulario principal.",
      "Puedes registrarte con nombre, edad y número de contacto en el formulario del sitio principal."
    ], text);
  }
  
  if (containsAny(text, ["contact", "correo", "whatsapp", "telefono"])) {
    rememberTopic("human");
    return pickResponse(humanHandoff, text);
  }
  
  if (text.includes("?")) {
    rememberTopic("general");
    return styleReply(buildHelpfulReply(text), text);
  }
  
  rememberTopic("general");
  return styleReply(buildHelpfulReply(text), text);
}
