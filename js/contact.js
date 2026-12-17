import hamburgerMenu from "./burger_menu.js";
import { contactFormValidations } from "./contact_form.js";
import { currentYear } from "./footer_year.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {
  hamburgerMenu(".panel-btn", ".panel", ".menu");
  contactFormValidations();
  currentYear(".footer_year");
})