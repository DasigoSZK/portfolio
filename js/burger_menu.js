export default function hamburgerMenu(panelBtn, panel, menuLink) {
  const d = document;

  d.addEventListener("click", (e) => {
    if (typeof panelBtn !== "string") { return console.log(`El parametro ${panelBtn} del menu hamburguesa no es un nombre de clase válido`) }
    if (typeof panel !== "string") { return console.log(`El parametro ${panel} del menu hamburguesa no es un nombre de clase válido`) }
    if (typeof menuLink !== "string") { return console.log(`El parametro ${menuLink} del menu hamburguesa no es un nombre de clase válido `) }

    const $btn = d.querySelector(panelBtn);

    // Clic en el botón (o en una de sus barras): abre/cierra el menú
    if (e.target.matches(panelBtn) || e.target.matches(`${panelBtn} *`)) {
      d.querySelector(panel).classList.toggle("menu-is-active");
      $btn.classList.toggle("is-active");
      // Informa a los lectores de pantalla si el menú quedó abierto o cerrado
      $btn.setAttribute("aria-expanded", $btn.classList.contains("is-active"));
    }
    // Clic en un link del menú: cierra el menú
    if (e.target.matches(`${menuLink} *`)) {
      d.querySelector(panel).classList.remove("menu-is-active");
      $btn.classList.remove("is-active");
      $btn.setAttribute("aria-expanded", "false");
    }
  })
}