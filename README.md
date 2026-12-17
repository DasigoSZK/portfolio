<div align="center">

[🇦🇷 Español](#es) · [🇬🇧 English](#en)

<a id="es"></a>

# 👾 dasigo@portfolio:~$

Portfolio personal con estética **retro · pixel-art · espacial**, hecho "a mano" con HTML, CSS y JavaScript.

[![Live demo](https://img.shields.io/badge/🚀_live_demo-online-f9d342?style=flat-square)](https://dasigoszk.github.io/portfolio/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-0-3b0771?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-292826?style=flat-square)

<img src="assets/readme/preview.png" alt="Vista previa del portfolio" width="800">

</div>

## 🪐 ¿Qué es?

Mi carta de presentación como desarrollador: quién soy, en qué trabajo, mis proyectos y cómo contactarme. Cada sección es una "ventana de terminal" flotando en el espacio.

## 🧩 ¿Por qué sin frameworks?

Es **a propósito**. Quería un portfolio minimalista que casi no necesite mantenimiento:

- 🍦 **Vanilla**: HTML, CSS y JS nativos, sin build ni `npm install`.
- 📦 **Cero dependencias**: nada que actualizar ni que se rompa con el tiempo.
- 🔧 **Lógica desde cero**: slider, menú, validación del formulario y animaciones hechos a mano.
- 🌐 **Estático**: se publica tal cual en GitHub Pages.

## ✨ Features

- 💻 Interfaz con ventanas estilo terminal.
- 🗂️ Proyectos y skills generados desde archivos JSON.
- 🛸 Una nave de texto que dispara a las skills (se pausa cuando no está en pantalla).
- 📬 Formulario de contacto con validación nativa del navegador.
- ♿ Respeta `prefers-reduced-motion`.

## ▶️ Correrlo en local

Los scripts son módulos ES, así que el sitio tiene que servirse por HTTP (abrir el HTML con `file://` no funciona):

1. Clonar el repo.
2. Abrir la carpeta en VS Code.
3. Click derecho en `index.html` → **Open with Live Server**.

## 📁 Estructura

```
├── index.html · about.html · work.html · contact.html
├── styles.css        # todo el CSS (mobile-first)
├── js/               # un módulo de entrada por página + utilidades
├── data/             # projects.json y skills.json
└── assets/           # imágenes, sonidos y CV
```

## 🛠️ Mantenimiento

Para actualizar el contenido **no hace falta tocar HTML ni JS**: solo los JSON.

### Proyectos → `data/projects.json`

Agregá un objeto al array y su imagen en `assets/projects/`:

```json
{
  "title": "Mi Proyecto",
  "image": "assets/projects/mi-proyecto.webp",
  "description": "Qué hace, en una o dos frases.",
  "url": "https://mi-proyecto.com",
  "repo": "https://github.com/DasigoSZK/mi-proyecto",
  "technologies": ["JavaScript", "Node.js"]
}
```

- `url` o `repo` en `null` → se oculta ese botón.
- El orden del array es el orden en pantalla.

### Skills → `data/skills.json`

```json
{ "group": "learning", "items": ["Next.js", "Laravel"] }
```

- Nueva tecnología → sumá un string a `items`.
- Nuevo grupo → sumá un objeto `{ "group", "items" }`.

### CV → `assets/cv/`

Reemplazá `cv-en.pdf` / `cv-es.pdf` por la versión nueva con **el mismo nombre**.

## 🚀 Deploy

Publicado con **GitHub Pages**: cada push a la rama publicada actualiza el sitio. Todas las rutas son relativas para que funcione dentro del subdirectorio `/portfolio/`.

## 📄 Licencia

[MIT](LICENSE) © Dasigo Szkamarda

## 📡 Contacto

¿Charlamos? Escribime desde la [sección de contacto](https://dasigoszk.github.io/portfolio/contact.html) 👽

<br>

---

<div align="center">🛸 &nbsp;·&nbsp; · &nbsp;·&nbsp; 🛸</div>

---

<br>

<div align="center">

<a id="en"></a>

# 👾 dasigo@portfolio:~$

Personal portfolio with a **retro · pixel-art · space** look, handcrafted with HTML, CSS and JavaScript.

[![Live demo](https://img.shields.io/badge/🚀_live_demo-online-f9d342?style=flat-square)](https://dasigoszk.github.io/portfolio/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-0-3b0771?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-292826?style=flat-square)

</div>

## 🪐 What is it?

My developer business card: who I am, what I work with, my projects and how to reach me. Every section is a "terminal window" floating in space.

## 🧩 Why no frameworks?

It's **on purpose**. I wanted a minimalist portfolio that needs almost no maintenance:

- 🍦 **Vanilla**: native HTML, CSS and JS, no build step and no `npm install`.
- 📦 **Zero dependencies**: nothing to update, nothing to break over time.
- 🔧 **Logic from scratch**: slider, menu, form validation and animations, all handmade.
- 🌐 **Static**: served as-is on GitHub Pages.

## ✨ Features

- 💻 Terminal-style window interface.
- 🗂️ Projects and skills rendered from JSON files.
- 🛸 A text spaceship that shoots at the skills (pauses when off-screen).
- 📬 Contact form with native browser validation.
- ♿ Respects `prefers-reduced-motion`.

## ▶️ Run it locally

Scripts are ES modules, so the site must be served over HTTP (opening the HTML via `file://` won't work):

1. Clone the repo.
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server**.

## 📁 Structure

```
├── index.html · about.html · work.html · contact.html
├── styles.css        # all the CSS (mobile-first)
├── js/               # one entry module per page + utilities
├── data/             # projects.json and skills.json
└── assets/           # images, sounds and CV
```

## 🛠️ Maintenance

Updating the content **doesn't require touching HTML or JS**: just the JSON files.

### Projects → `data/projects.json`

Add an object to the array and its image to `assets/projects/`:

```json
{
  "title": "My Project",
  "image": "assets/projects/my-project.webp",
  "description": "What it does, in one or two sentences.",
  "url": "https://my-project.com",
  "repo": "https://github.com/DasigoSZK/my-project",
  "technologies": ["JavaScript", "Node.js"]
}
```

- `url` or `repo` set to `null` → that button is hidden.
- Array order is display order.

### Skills → `data/skills.json`

```json
{ "group": "learning", "items": ["Next.js", "Laravel"] }
```

- New technology → add a string to `items`.
- New group → add a `{ "group", "items" }` object.

### CV → `assets/cv/`

Replace `cv-en.pdf` / `cv-es.pdf` with the new version, keeping **the same name**.

## 🚀 Deploy

Published with **GitHub Pages**: every push to the published branch updates the site. All paths are relative so it works inside the `/portfolio/` subdirectory.

## 📄 License

[MIT](LICENSE) © Dasigo Szkamarda

## 📡 Contact

Let's talk! Reach me through the [contact section](https://dasigoszk.github.io/portfolio/contact.html) 👽
