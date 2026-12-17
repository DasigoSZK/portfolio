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

  // Con las skills ya en pantalla, arranca la nave que les dispara
  shootingShip($root);
}

// Espera la cantidad de milisegundos indicada (para escribir el loop de la nave paso a paso)
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// Nave decorativa: se mueve sola hasta quedar debajo de una skill al azar, le dispara un "|"
// y la skill se ilumina. Repite sin fin, pero solo mientras la ventana está en pantalla.
async function shootingShip($root) {
  const $body = $root.querySelector(".skills_body");
  const $arena = $root.querySelector(".skills_arena");
  const $ship = $root.querySelector(".skills_ship");
  const $skills = [...$root.querySelectorAll(".skills_list .tech")];
  if (!$ship || $skills.length === 0) return;

  // Si el usuario prefiere menos movimiento, la nave queda quieta (el CSS la centra)
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Pausa la animación cuando la ventana no se ve (no tiene sentido gastar CPU)
  let isVisible = false;
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
  }).observe($root);

  let shipX = 0; // desplazamiento horizontal actual de la nave, en px

  while (true) {
    if (!isVisible) {
      await wait(500);
      continue;
    }

    // 1. Elige una skill al azar
    const $target = $skills[Math.floor(Math.random() * $skills.length)];

    // 2. Mueve la nave hasta quedar debajo de la skill (sin salirse de la ventana).
    //    Las posiciones se miden en cada vuelta, así se adapta si cambia el tamaño de pantalla.
    const arenaRect = $arena.getBoundingClientRect();
    const targetRect = $target.getBoundingClientRect();
    const shipWidth = $ship.offsetWidth;
    const targetCenter = targetRect.left + targetRect.width / 2 - arenaRect.left;
    const newX = Math.min(Math.max(targetCenter - shipWidth / 2, 0), arenaRect.width - shipWidth);

    // Duración proporcional a la distancia: la nave viaja siempre a la misma velocidad
    const moveTime = Math.max(250, Math.abs(newX - shipX) * 3);
    $ship.style.transitionDuration = `${moveTime}ms`;
    $ship.style.transform = `translateX(${newX}px)`;
    shipX = newX;
    await wait(moveTime);

    // 3. Dispara: crea un "|" en la punta de la nave y lo anima hacia arriba hasta la skill
    const bodyRect = $body.getBoundingClientRect();
    const shipRect = $ship.getBoundingClientRect();
    const startX = shipRect.left + shipRect.width / 2 - bodyRect.left;
    const startY = shipRect.top - bodyRect.top;
    const distance = startY - ($target.getBoundingClientRect().bottom - bodyRect.top);

    const $shot = d.createElement("span");
    $shot.className = "skills_shot";
    $shot.textContent = "|";
    $shot.style.left = `${startX}px`;
    $shot.style.top = `${startY}px`;
    $body.appendChild($shot);

    await $shot.animate(
      [
        { transform: "translate(-50%, 0)" },
        { transform: `translate(-50%, -${distance}px)` }
      ],
      { duration: distance * 1.5, easing: "linear" }
    ).finished;
    $shot.remove();

    // 4. Impacto: la skill se ilumina un instante
    $target.classList.add("is-hit");
    await wait(300);
    $target.classList.remove("is-hit");

    // 5. Pausa antes del próximo disparo
    await wait(1200);
  }
}
