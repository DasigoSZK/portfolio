import { getProjects, renderMessage, toSlug } from "./projects_data.js";

const d = document;

// Pone la URL en el link, o lo quita de la tarjeta si el proyecto no la tiene (null)
const fillLink = ($link, url) => {
  if (url) {
    $link.href = url;
  } else {
    $link.remove();
  }
};

// Work: crea una workcard por proyecto (desde data/projects.json)
export async function workProjects(container, template) {
  const $container = d.querySelector(container);
  const $template = d.querySelector(template);
  if (!$container || !$template) return;

  // Carga de datos: si falla o no hay proyectos, se muestra un mensaje en lugar de la sección vacía
  let projects;
  try {
    projects = await getProjects();
  } catch (err) {
    console.error(err);
    renderMessage($container, "error: could not load projects");
    return;
  }

  if (projects.length === 0) {
    renderMessage($container, "no projects yet");
    return;
  }

  const $fragment = d.createDocumentFragment();

  projects.forEach((project, index) => {
    const $card = $template.content.firstElementChild.cloneNode(true);

    // Las tarjetas impares invierten el lado de la imagen (solo se nota en escritorio)
    if (index % 2 === 1) $card.classList.add("workcard--reverse");

    $card.querySelector(".workcard_path").textContent = `~/work/${toSlug(project.title)}`;
    $card.querySelector(".workcard_title").textContent = project.title;

    const $img = $card.querySelector(".workcard_img");
    $img.src = project.image;
    $img.alt = `${project.title} website preview`;

    $card.querySelector(".workcard_text").textContent = project.description;

    // Una etiqueta (chip) por tecnología
    const $techs = $card.querySelector(".technologies_container");
    project.technologies.forEach(tech => {
      const $tech = d.createElement("span");
      $tech.className = "tech";
      $tech.textContent = tech;
      $techs.appendChild($tech);
    });

    // Links: si el proyecto no tiene ninguno, se quita también su contenedor
    fillLink($card.querySelector(".workcard_url"), project.url);
    fillLink($card.querySelector(".workcard_repo"), project.repo);
    const $links = $card.querySelector(".workcard_links");
    if ($links.children.length === 0) $links.remove();

    $fragment.appendChild($card);
  });

  $container.appendChild($fragment);
}
