import hamburgerMenu from "./burger_menu.js";
import { currentYear } from "./footer_year.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {
  hamburgerMenu(".panel-btn", ".panel", ".menu");
  currentYear(".footer_year");
})