# Feria Digital Agropecuaria

## Descripción del proyecto

Este proyecto consiste en una página web llamada **Feria Digital Agropecuaria**, en la cual se muestran algunos cultivos importantes como el café, cacao, plátano, aguacate y mango.

La página permite explorar información sobre los cultivos, ver una galería de imágenes, conocer algunas historias del campo y realizar una inscripción.

El objetivo del proyecto es mostrar de manera sencilla información sobre productos agrícolas y practicar el desarrollo de páginas web usando **HTML, CSS y JavaScript**.

---

## Tecnologías utilizadas

En el desarrollo del proyecto se utilizaron las siguientes tecnologías:

* **HTML**: para la estructura de la página web.
* **CSS**: para el diseño y los estilos visuales.
* **JavaScript**: para agregar interactividad como botones, navegación entre secciones y validación del formulario.

---

## Funcionalidades

La página cuenta con varias secciones:

* **Tipo de cultivo:** muestra información e imágenes de diferentes cultivos como café, cacao, plátano, aguacate y mango.
* **Galería de fotos:** muestra imágenes relacionadas con los cultivos.
* **Historias:** sección donde se pueden agregar historias o experiencias del campo.
* **Inscripción:** formulario donde los usuarios pueden registrarse.
* **Contacto:** información de contacto del creador del proyecto.

También incluye validaciones en el formulario para verificar la edad y el número de contacto.

---

## Estructura del proyecto

El proyecto está organizado de la siguiente manera:

index.html
estilos.css
funciones.js
img/

La carpeta **img** contiene las imágenes utilizadas en la página.

---

## Autor

Proyecto realizado por:

Everaldy Ayala Usuga
Alejandra Valencia Villa
Alejandro Velasquez Machado

Santa Bárbara, Antioquia
Correo: [everaldya@gmail.com](mailto:everaldya@gmail.com)

---

## Objetivo del proyecto

El objetivo principal fue aprender a crear una página web interactiva utilizando tecnologías básicas de desarrollo web y mostrar información sobre productos del sector agropecuario.

##  Implementación de Autenticación con Firebase

En esta actualización del proyecto, implementamos un sistema de autenticación de usuarios utilizando Firebase, con el objetivo de mejorar la seguridad y permitir el acceso controlado a la plataforma de la feria digital.

###  Funcionalidades desarrolladas

- Implementamos el registro de usuarios mediante correo electrónico y contraseña
- Configuramos el envío de verificación de correo al momento del registro
- Desarrollamos el inicio de sesión validando que el usuario haya verificado su correo
- Agregamos mensajes de alerta para guiar al usuario durante el proceso

###  Tecnologías utilizadas

- Firebase Authentication
- JavaScript (ES Modules)
- HTML y CSS

###  Mejoras en la interfaz

- Rediseñamos el formulario de inicio de sesión para hacerlo más organizado
- Aplicamos estilos modernos con CSS
- Mejoramos los botones con efectos interactivos (hover)
- Organizamos el diseño para que fuera más limpio y centrado

###  Resultado

Con esta implementación, logramos que el sistema permita registrar usuarios de forma segura, verificar sus correos electrónicos y controlar el acceso a la plataforma, mejorando la confiabilidad y el aspecto profesional del proyecto.

---

## Análisis de Errores y Mejoras

### 1. ¿Qué error fue el más crítico?

**Error crítico: Estructura HTML incorrecta del login**

El formulario de login estaba ubicado dentro del `<head>` en lugar del `<body>`, lo que causaba:
- Problemas de renderizado de los elementos
- El contenido no se mostraba correctamente en la pantalla
- Los event listeners del JavaScript no funcionaban adecuadamente
- Conflictos con el orden de carga de los elementos

**Solución aplicada:** Movimos el login al `<body>` como primer elemento, envolviéndolo en un contenedor que se muestra/oculta según el estado de autenticación. Esto aseguró que todos los elementos se rendericen correctamente y los eventos JavaScript funcionaran sin problemas.

---

### 2. ¿Qué error no había detectado antes?

**Error: Falta de persistencia de sesión**

Cuando un usuario iniciaba sesión correctamente y luego recargaba la página (`F5` o `Ctrl+R`), la sesión se perdía y volvía al login. Estoes problematic porque:
- El usuario pierde el acceso (aunque esté logueado en Firebase)
- La experiencia es frustrante y poco profesional
- No hay verificación del estado de autenticación actual

**Por qué no se detectó:** Durante el desarrollo, con navegadores modernos y caché, el comportamiento parecía funcionar bien. Solo se evidencia cuando se recarga la página.

**Recomendación:** Implementar un listener de autenticación de Firebase para mantener sincronizada la UI con el estado real de la sesión.

---

### 3. ¿Qué mejorarías la próxima semana?

**Mejoras prioritarias:**

1. **Persistencia de sesión:**
   - Implementar `onAuthStateChanged()` de Firebase para verificar el estado al cargar la página
   - Guardar el estado de sesión en localStorage
   - Mostrar/ocultar automáticamente login o contenido según corresponda

2. **Funcionalidad de cultivos:**
   - Implementar las funciones `mostrarCafe()`, `mostrarCacao()`, etc. que están en botones pero sin definir
   - Crear base de datos con información detallada de cada cultivo
   - Usar un objeto de datos centralizado en lugar de repetir código

3. **Sistema de roles y permisos:**
   - Diferenciar entre usuarios normales y administradores
   - Permitir a administradores agregar nuevos cultivos e historias

4. **Mejora de la galería:**
   - Implementar un modal o lightbox para ver imágenes en tamaño completo
   - Agregar funcionalidad de filtrado por cultivo

5. **Base de datos para las historias e inscripciones:**
   - Guardar los datos de inscripción en Firestore
   - Permitir que los productores agreguen sus propias historias

---

### 4. ¿Qué validación falta?

**Validaciones faltantes en el sistema:**

1. **Validación de email:**
   - Verificar formato correcto de email antes de enviar a Firebase
   - Validar que el email no esté duplicado

2. **Validación de contraseña:**
   - Mínimo de 8 caracteres
   - Requerer mayúsculas, minúsculas y números
   - Mostrar indicador de fortaleza de contraseña

3. **Validaciones en formulario de inscripción:**
   - Validar que el nombre no esté vacío y tenga mínimo 3 caracteres
   - Validar que la edad sea número válido y mayor a 12
   - Validar que el contacto sea solo números de 10 dígitos
   - Validar que todos los campos requeridos se completen

4. **Validación de términos y condiciones:**
   - Requerir aceptación de términos antes de permitir registro
   - Mostrar modal con términos y condiciones

5. **Rate limiting:**
   - Limitar intentos fallidos de login para evitar fuerza bruta
   - Implementar CAPTCHA en el registro

---

### 5. ¿Cómo mejorarías la experiencia del usuario?

**Mejoras para UX/UI:**

1. **Indicadores visuales de estado:**
   - Mostrar spinner o loading cuando se envía formulario
   - Indicar con colores diferentes si un campo es válido o inválido
   - Mostrar mensaje de "Cargando..." cuando se verifica el email

2. **Mensajes más claros y amigables:**
   - Reemplazar `alert()` con modales personalizados o notificaciones toast
   - Mostrar mensajes de error específicos (ej: "Email no existe" en lugar de código de error)
   - Mensajes de éxito más informativos

3. **Diseño responsive:**
   - Asegurar que funcione correctamente en dispositivos móviles
   - Ajustar tamaños de fuentes y botones para móvil
   - Hacer el menú mobile-friendly (hamburguesa en dispositivos pequeños)

4. **Animaciones y transiciones:**
   - Agregar transiciones suaves al cambiar entre login y contenido principal
   - Animar la aparición de secciones
   - Efectos visuales en los botones más fluidos

5. **Accesibilidad:**
   - Agregar etiquetas `<label>` correctas para inputs
   - Mejorar contraste de colores para WCAG compliance
   - Permitir navegación por teclado (Tab, Enter)
   - Agregar atributos ARIA para lectores de pantalla

6. **Retroalimentación visual:**
   - Cambiar el cursor a "pointer" en elementos interactivos
   - Mostrar boton de login/registro en estado "disabled" mientras se procesa
   - Indicar visual mente cuando un correo ha sido verificado

7. **Flujo de usuario mejorado:**
   - Limpiar mensaje de error/éxito automáticamente después de 5 segundos
   - Ir automáticamente a "Inicio" después de un login exitoso
   - Permitir cerrar sesión desde cualquier parte de la aplicación

8. **Optimización de rendimiento:**
   - Lazy load de las imágenes de la galería
   - Comprimir imágenes para reducir tiempo de carga
   - Minificar CSS y JavaScript

---

## Conclusión

El proyecto ha avanzado significativamente con la implementación de autenticación Firebase. Sin embargo, existen oportunidades importantes de mejora enfocadas en la persistencia de datos, validaciones robustas y experiencia del usuario. Las próximas iteraciones deben concentrarse en resolver el problema de la sesión persistente y completar las funcionalidades incompletas (como mostrar datos de cultivos).
