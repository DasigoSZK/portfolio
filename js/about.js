import hamburgerMenu from "./burger_menu.js";
import { aboutSkills } from "./skills.js";
import { currentYear } from "./footer_year.js";
import { autoSlider } from "./slider.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {
  hamburgerMenu(".panel-btn", ".panel", ".menu");
  aboutSkills(".skills", "#skill-group-template");
  currentYear(".footer_year");
  autoSlider(".testimonials", 7000);
})