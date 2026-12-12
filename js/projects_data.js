const d = document;

// Ruta del JSON con los proyectos. Se resuelve desde la página HTML, no desde este archivo.
const PROJECTS_URL = "./data/projects.json";

// Descarga y devuelve el array de proyectos. Si falla, lanza el error para que lo maneje quien llama.
export async function getProjects(url = PROJECTS_URL) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} al cargar ${url}`);

  return res.json();
}

// Reemplaza el contenido del contenedor por un mensaje estilo terminal (error o lista vacía)
export function renderMessage($container, message) {
  const $message = d.createElement("p");
  $message.className = "projects_message";
  $message.textContent = message;
  $container.replaceChildren($message);
}

// Muestra el link con su URL, o lo oculta si el proyecto no la tiene (null)
export function setLink($link, url) {
  $link.classList.toggle("none", !url);

  if (url) {
    $link.href = url;
  } else {
    $link.removeAttribute("href");
  }
}
