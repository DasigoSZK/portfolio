import hamburgerMenu from "./burger_menu.js";
import { currentYear } from "./footer_year.js";
import { workProjects } from "./work_projects.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {
  hamburgerMenu(".panel-btn", ".panel", ".menu");
  currentYear(".footer_year");
  workProjects(".work", "#workcard-template");
})