const d = document;

// Escribe el año actual en el elemento indicado (el año del copyright del footer).
// El HTML ya trae un año escrito como respaldo, por si el JS no llega a ejecutarse.
export function currentYear(selector) {
  const $year = d.querySelector(selector);
  if (!$year) return;

  $year.textContent = new Date().getFullYear();
}
