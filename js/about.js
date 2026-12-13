import hamburgerMenu from "./burger_menu.js";
import { moveSpacehsip } from "./move_spaceship.js";
import { currentYear } from "./footer_year.js";
import { autoSlider } from "./slider.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {
  hamburgerMenu(".panel-btn", ".panel", ".menu");
  moveSpacehsip(".skills", ".icons_spaceship");
  currentYear(".footer_year");
  autoSlider(".testimonials", 7000);
})