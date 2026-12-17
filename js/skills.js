import { getJSON } from "./get_json.js";
import { renderMessage } from "./projects_data.js";

const d = document;

// Ruta del JSON con las skills. Se resuelve desde la página HTML, no desde este archivo.
const SKILLS_URL = "./data/skills.json";

// About: genera los grupos de skills (desde data/skills.json) dentro de la ventana "~/skills".
// Cada grupo es un título ("focus:") y una lista de chips con las tecnologías.
export async function aboutSkills(root, template) {
  const $root = d.querySelector(root);
  const $template = d.querySelector(template);
  if (!$root || !$template) return;

  const $groups = $root.querySelector(".skills_groups");

  // Carga de datos: si falla o no hay grupos, se muestra un mensaje dentro de la ventana
  let groups;
  try {
    groups = await getJSON(SKILLS_URL);
  } catch (err) {
    console.error(err);
    renderMessage($groups, "error: could not load skills");
    return;
  }

  if (groups.length === 0) {
    renderMessage($groups, "no skills yet");
    return;
  }

  // Crea un bloque por grupo clonando el <template> y los inserta todos juntos (un solo repintado)
  const $fragment = d.createDocumentFragment();

  groups.forEach(({ group, items }) => {
    const $group = $template.content.firstElementChild.cloneNode(true);
    const $list = $group.querySelector(".skills_list");

    // Título estilo salida de "ls -R": "focus:"
    $group.querySelector(".skills_group-name").textContent = `${group}:`;

    // Un chip por tecnología
    items.forEach(item => {
      const $skill = d.createElement("li");
      $skill.className = "tech";
      $skill.textContent = item;
      $list.appendChild($skill);
    });

    $fragment.appendChild($group);
  });

  $groups.appendChild($fragment);
}
