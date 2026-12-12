import hamburgerMenu from "./burger_menu.js";
import { autoSlider } from "./slider.js";
import { homeProjects } from "./home_projects.js";
import { contactFormValidations } from "./contact_form.js";
import { btnSound } from "./btn_sound.js";
import { alienEffect } from "./alien_hero_effect.js";
import { currentYear } from "./footer_year.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {
  hamburgerMenu(".panel-btn", ".panel", ".menu");
  autoSlider();
  homeProjects(".home_projects", "#folder-template");
  contactFormValidations();
  btnSound(".hero-btn");
  alienEffect(".hero_img", ".hero");
  currentYear(".footer_year");
})