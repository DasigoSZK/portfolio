import { getProjects, renderMessage, setLink, toSlug } from "./projects_data.js";

const d = document;
const FOLDER_ICON = "assets/home/folder-icon2.png";
const FOLDER_ICON_SELECTED = "assets/home/folder-icon2-selected.png";

// Home: crea una carpeta por proyecto (desde data/projects.json) y, al elegir una,
// muestra ese proyecto en el visualizador
export async function homeProjects(root, template) {
  const $root = d.querySelector(root);
  const $template = d.querySelector(template);
  if (!$root || !$template) return;

  const $explorer = $root.querySelector(".projects_explorer");
  const $folders = $root.querySelector(".projects_folders");
  const $preview = $root.querySelector(".projects_preview");
  const $previewPath = $root.querySelector(".preview_path");
  const $previewTitle = $root.querySelector(".preview_title");
  const $previewImg = $root.querySelector(".preview_img");
  const $previewText = $root.querySelector(".preview_text");
  const $url = $root.querySelector(".preview_url");
  const $repo = $root.querySelector(".preview_repo");

  // Carga de datos: si falla o no hay proyectos, se muestra un mensaje dentro de la ventana
  // (reemplaza el cuerpo; la barra de la ventana queda)
  let projects;
  try {
    projects = await getProjects();
  } catch (err) {
    console.error(err);
    renderMessage($explorer, "error: could not load projects");
    return;
  }

  if (projects.length === 0) {
    renderMessage($explorer, "no projects yet");
    return;
  }

  // Crea las carpetas clonando el <template> y las inserta todas juntas (un solo repintado)
  const $fragment = d.createDocumentFragment();

  projects.forEach((project, index) => {
    const $folder = $template.content.firstElementChild.cloneNode(true);
    $folder.dataset.index = index;
    $folder.querySelector(".folder_name").textContent = project.title;
    $fragment.appendChild($folder);
  });

  $folders.appendChild($fragment);

  // Marca la carpeta elegida y actualiza el visualizador con los datos del proyecto
  const selectProject = (index) => {
    const project = projects[index];

    $folders.querySelectorAll(".folder").forEach($folder => {
      const isSelected = $folder.dataset.index === String(index);
      $folder.classList.toggle("folder--selected", isSelected);
      $folder.setAttribute("aria-pressed", isSelected);
      $folder.querySelector("img").src = isSelected ? FOLDER_ICON_SELECTED : FOLDER_ICON;
    });

    $previewPath.textContent = `~/projects/${toSlug(project.title)}`;
    $previewTitle.textContent = project.title;
    $previewImg.src = project.image;
    $previewImg.alt = `${project.title} website preview`;
    $previewText.textContent = project.description;
    setLink($url, project.url);
    setLink($repo, project.repo);

    // Fundido corto del contenido, salvo que el usuario prefiera menos movimiento
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $preview.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    }
  };

  // Al cargar, se muestra el primer proyecto
  selectProject(0);

  // Click en cualquier parte de una carpeta (ícono o nombre). También responde a Enter/Espacio,
  // porque la carpeta es un <button>.
  d.addEventListener("click", e => {
    const $folder = e.target.closest(".folder");
    if (!$folder) return;

    // Sonido solo en escritorio
    if (window.innerWidth > 1024) {
      const openSound = new Audio("./assets/sounds/openFolder.flac");
      openSound.volume = 0.5;
      openSound.play();
    }

    selectProject(Number($folder.dataset.index));
  });
}
