# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Portfolio personal de Dasigo Szkamarda con estética retro / pixel-art / espacial. HTML, CSS y JavaScript vanilla: sin frameworks, sin `package.json`, sin build, sin linter y sin tests.

La rama `refactor` parte de `e943e2d`, el último commit antes del intento de convertir el sitio en SPA. Ese intento sigue en `origin/SPA` y no se usa como base.

El `README.md` es bilingüe (español arriba, inglés abajo, con el mismo contenido) e incluye una guía de mantenimiento (JSON de proyectos y skills, CV). Si cambia algo de eso, hay que actualizar las dos mitades. La captura que muestra va en `assets/readme/preview.png`.

## Cómo ejecutarlo

Los scripts son módulos ES (`<script type="module">`), así que el sitio **debe servirse por HTTP**: abrir el HTML con `file://` no funciona. Levantar el sitio con la extensión **Live Server** de VS Code.

## Arquitectura

- **MPA de 4 páginas:** `index.html`, `about.html`, `work.html` y `contact.html`. Cada una repite el mismo `<head>`, header/nav y footer, así que un cambio en esas partes hay que hacerlo en los 4 archivos. En cada página, los links del header que apuntan a ella misma llevan `aria-current="page"`, que el CSS usa para subrayarlos.
- **Componentes reutilizables:** `.pane--terminal` es la ventana de terminal (aspecto en `.pane--terminal`; la posición dentro del hero está en `.hero .pane`). Los 3 puntos (`.pane_dot`) van **solo en el hero**: las demás ventanas (explorador y visualizador del home, workcards, CV) llevan una barra con solo la ruta (`~/projects`, `~/cv`...), alineada a la izquierda y sin el prompt `dasigo@portfolio:`. El título se centra únicamente dentro del hero (`.hero .pane_title`). `.cmd-btn` es el botón estilo comando (borde amarillo fino) para botones nuevos: comparte la regla con `.hero-btn` y `.form_submit`, pero no dispara sonido.
- **Hero:** en todas las páginas, el panel del hero simula una ventana de terminal (`.pane--terminal`): una barra decorativa (`.pane_bar`, con 3 puntos y un título) y un cuerpo (`.pane_body`). Sus colores y su fuente son custom properties `--color-terminal-*` y `--font-terminal`.
  - `index.html` usa el hero completo (`.hero`, con foto y efecto alien). Su panel lleva además `.pane--home` (en escritorio se ubica a la izquierda) y muestra `> whoami`, el nombre (`.pane_name`, `<h1>`), un subtítulo y botones estilo comando (`.hero-btn`: `./work` y `./contact`, que llevan a `#projects` y `#contact`).
  - Las demás páginas usan `.hero--short`, con el comando `> cd ~/pagina` y una frase en el `<h1>`, que cambia en cada página.
- **Footer:** el año del copyright (`.footer_year`) lo escribe `js/footer_year.js`. El año que figura en el HTML es solo un respaldo por si el JS no se ejecuta. Los links de CV son temporales (`<span class="link_soon">`) hasta que existan los PDFs (ver **CV**).
- **CV:** los PDFs tienen rutas fijas: `assets/cv/cv-en.pdf` y `assets/cv/cv-es.pdf`. Para actualizar el CV basta con reemplazar el PDF con el mismo nombre: no se toca HTML ni JS (no hay JSON a propósito: para 2 links no compensa sumar fetch + JS en las 4 páginas). Aparece en el footer de las 4 páginas y en `article.contact_cv` de `contact.html` (ventana `.pane--terminal` con barra `~/cv`, `> ls ~/cv`, una fila `.cv_file` por PDF y una vista previa). Mientras no existan los PDFs, todo muestra "(soon)". **Activación (una sola vez, cuando estén los PDFs):**
  1. Footer de las 4 páginas: cada `<span class="link_soon">EN-CV (soon)</span>` → `<a href="assets/cv/cv-en.pdf" download>EN-CV</a>` (ídem ES).
  2. `contact.html`, filas de `.cv_files`: cada `<span class="link_soon">(soon)</span>` → `<a class="cmd-btn" href="assets/cv/cv-en.pdf" download>./download</a>` (ídem ES).
  3. `contact.html`: reemplazar `<p class="cv_placeholder">// preview coming soon</p>` por el `<object class="cv_preview">` que está en el comentario de arriba (su `<p>` interno es el respaldo para navegadores que no muestran PDFs embebidos, como muchos móviles).
- **Un JS de entrada por página:** `js/index.js`, `js/about.js`, `js/work.js` y `js/contact.js`. Cada uno importa funciones de los demás módulos de `js/` y las inicializa en `DOMContentLoaded`, pasándoles selectores CSS como argumentos.
- **Delegación de eventos:** casi todos los módulos registran un listener en `document` y filtran con `e.target.matches(selector)`.
- **Presentación (`about.html`, `div.info_text`):** ventana `.pane--terminal` con barra `~/about`, encabezado `> cat about-me.txt` y un `p.info_paragraph` por párrafo (comparte estilo con `.preview_text`/`.workcard_text`). Lleva fondo opaco (`--color-terminal-bg-solid`) porque el alien `.info_img` queda detrás. El texto está orientado a reclutadores: quién soy → cómo aprendo → con qué trabajo → qué busco.
- **Skills (`about.html`, `article.about_skills`, `data/skills.json`):** ventana `.pane--terminal` con barra `~/skills` y salida estilo `ls -R`. `data/skills.json` es un array de grupos `{ group, items[] }` (hoy: `focus`, `also`, `learning`); el orden del array es el orden en pantalla. Para sumar una tecnología, basta con agregar un string a `items` (o un objeto para un grupo nuevo): no hay que tocar ni HTML ni JS.
  - `js/skills.js` expone `aboutSkills(root, template)`: carga el JSON con `getJSON()`, clona `#skill-group-template` por grupo (`h3.skills_group-name` + `ul.skills_list`) y crea un chip `li.tech` por item (mismo estilo que las workcards). Si falla, usa `renderMessage()`.
  - Nave decorativa (`.skills_arena` > `pre.skills_ship`, `aria-hidden`): `shootingShip()` es un loop `async` que mueve la nave debajo de un chip al azar (transición CSS en `transform`), anima un disparo `span.skills_shot` con `element.animate()` y marca el chip con `.is-hit` 300ms. Las posiciones se miden en cada vuelta con `getBoundingClientRect()`. Se pausa con un `IntersectionObserver` cuando la ventana no se ve, y no arranca con `prefers-reduced-motion` (el CSS centra la nave). Las líneas del `<pre>` van sin sangría porque respeta los espacios.
  - La ventana lleva fondo opaco (`--color-terminal-bg-solid`) porque la nave alien `.skills_img` queda detrás.
- **Testimonios (`about.html`, debajo de Skills):** `article.testimonials` es un slider. Cada testimonio es un `<figure class="slide">` (cita en `<blockquote>` y autor en `<figcaption>`) dentro de `.slider_track`, con un `<button class="slider_dot">` por slide. `js/slider.js` expone `autoSlider(selector, delay)`: lee la cantidad de slides del HTML, mueve la pista con `translateX`, marca el punto activo con `aria-current` y se pausa con hover o foco. Para sumar un testimonio, basta con agregar el `<figure>` y su punto. Los textos son borradores para confirmar con personas reales: no publicar nombres inventados.
- **Proyectos (`data/projects.json`):** única fuente de datos de los proyectos. Es un array de objetos `{ title, image, description, url, repo, technologies[] }`. `url` y `repo` pueden ser `null`, y entonces su botón se oculta. El orden del array es el orden en pantalla. Las rutas de `image` son relativas a la página HTML (las imágenes van en `assets/projects/`). Para agregar un proyecto, basta con sumar un objeto y su imagen: no hay que tocar ni HTML ni JS.
  - `js/get_json.js` expone `getJSON(url)` (fetch + control de `res.ok` + `res.json()`), que usan proyectos y skills.
  - `js/projects_data.js` tiene lo compartido: `getProjects()` (delega en `getJSON()`), `renderMessage()` (mensaje de error o de lista vacía), `setLink()` (muestra u oculta un link según la URL) y `toSlug()` (título → nombre de carpeta para la barra de la ventana: "SwiftPay API" → "swiftpay-api").
  - Patrón de renderizado: el HTML define la estructura en un `<template>`, el JS la clona con `cloneNode(true)`, la rellena con `textContent`/`src`/`href` (nunca `innerHTML` con datos del JSON) y la inserta con un `DocumentFragment`.
  - Home: `article.home_projects` es una ventana `.pane--terminal` (el "explorador") que contiene la grilla de carpetas y una ventana interna (`.projects_window`, de fondo más claro) con el proyecto elegido. `js/home_projects.js` genera las carpetas (`<button class="folder">`, desde `#folder-template`) y actualiza `.projects_preview` al elegir una.
  - Work: `js/work_projects.js` genera un `article.workcard` por proyecto dentro de `section.work` (desde `#workcard-template`). Cada workcard es una ventana `.pane--terminal` con barra `~/work/<slug>` y un `.workcard_body`, que en escritorio es una grilla de 2 columnas (imagen de un lado, contenido del otro). Las tarjetas impares llevan `.workcard--reverse` e invierten los lados (zigzag). Las tecnologías son chips `span.tech` y los links sin URL se quitan de la tarjeta. La imagen y el texto comparten reglas con el visualizador del home (`.preview_img, .workcard_img` / `.preview_text, .workcard_text`).
- **Estado visual por clases de utilidad:** `.none` oculta un elemento; `.is-active` / `.menu-is-active` lo muestran o activan.
  - `.none` es un "oculto por defecto" que el CSS **puede pisar** a propósito (`.contact_loader.is-active`, `.footer_logo` en escritorio). Pero cualquier regla con `display` que esté más abajo en el archivo también le gana sin querer (pasó con `.cmd-btn`).
  - Para mostrar u ocultar desde JS algo que tiene su propio `display`, usar el atributo **`hidden`** (`$el.hidden = true`): el Reset tiene `[hidden] { display: none !important; }`, así que oculta siempre.
- **Rutas de assets:** todas son relativas (`assets/...` o `./assets/...`). Ojo: las rutas escritas dentro del JS (`new Audio(...)`, `img.src`, `style.backgroundImage`) se resuelven desde la **página HTML**, no desde el archivo `.js`, así que nunca llevan `../`. Las de `styles.css` se resuelven desde el propio CSS, que está en la raíz.
- **Formulario de contacto** (en `index.html` y `contact.html`, mismo HTML): `article.home_contact` es una ventana `.pane--terminal` con barra `~/contact`, y su `.pane_body.contact_body` contiene el encabezado `> ./contact`, el form y `.contact_send`. En el home, `.home_contact *` anula el `margin: auto` de `.home *` (en una columna flex lo achicaría todo). En `contact.html`, `.home_contact--contact` usa un fondo opaco (`--color-terminal-bg-solid`) para que la antena, que está detrás, no se transparente. `js/contact_form.js` lo valida con la API nativa del navegador (`novalidate` en el form, reglas en atributos `required`/`pattern`/`minlength`, y mensajes propios en el objeto `errorMessages`) y lo envía por `fetch` a `formsubmit.co`. El botón de submit está fuera del `<form>`, pero asociado con `form="contact-form"`, así que se escucha el evento `submit` del form. Los `pattern` se compilan con el flag `v`: dentro de `[...]`, el `-` va escapado (`\-`).
  - **formsubmit:** el endpoint es `https://formsubmit.co/ajax/6dc6c1fe40c722a5ff65b6cf7fed8538`. Responde HTTP 200 incluso cuando falla, así que el éxito se comprueba con `json.success === "true"`. Los campos ocultos `_subject`, `_template` y `_honey` (honeypot anti-spam) lo configuran. Solo se validan los campos dentro de `.form_input` / `.form_textarea`, para no tocar los ocultos.
- **Dependencias externas por CDN:** Google Fonts (JetBrains Mono, Roboto). El botón del menú móvil (`.burger`) es CSS propio y su lógica vive en `js/burger_menu.js`.

## CSS

- Todo está en un solo `styles.css`, organizado en secciones marcadas con comentarios: Custom Properties → Reset → Components → Utilities → Site Styles.
- Es mobile-first, con un único breakpoint `@media (min-width:1024px)` al final del archivo.
- Colores, fuentes y tamaños van como custom properties en `:root`: hay que reutilizarlas en lugar de escribir valores literales.
- Nombres de clases estilo BEM adaptado: `bloque_elemento` (guion bajo simple) y `bloque--modificador`. Ejemplos: `.projects_preview`, `.hero--short`, `.workcard--reverse`.

## Convenciones

- En JS, `const d = document;` y las variables que guardan elementos del DOM llevan prefijo `$` (`$form`, `$inputs`).
- Los comentarios del código están en español; el contenido visible del sitio, en inglés.
- Commits en español siguiendo la sintaxis de "Conventional Commits" (Ejemplo: "feat(servidor.js): crea servidor http con routing a '/precios'").
- Comentarios sencillos en español que expliquen cada bloque de código y/o función.

## Restricciones técnicas

- **Priorizar código vanilla:** resolver todo con HTML, CSS y JavaScript nativos. No agregar librerías, frameworks ni dependencias de terceros (npm o CDN). Si alguna parece realmente necesaria, consultarlo antes.
  - Excepciones aprobadas: **Google Fonts** (se mantiene por CDN) y **formsubmit.co** para el formulario, hasta que se decida otra solución.
- **Compatible con GitHub Pages:** el sitio debe ser 100% frontend y estático, sin backend, sin código de servidor y sin build. Como se publica en un subdirectorio (`usuario.github.io/repo/`), todas las rutas de assets, links y `import` deben ser **relativas** (`assets/...`, `./js/...`), nunca absolutas (`/assets/...`).

## Forma de trabajo

- El objetivo es doble: refactorizar y rediseñar el portfolio, y que el autor aprenda a usar Claude Code. Explicar el porqué de cada cambio y de cada comando.
- Abordar **un error o mejora por vez**, con cambios pequeños y fáciles de revisar.
- Actualizar el "CLAUDE.md" cuando las mejoras/cambios en el proyecto creen inconsistencias con lo escrito en este documento. 
