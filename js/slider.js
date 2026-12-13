const d = document;

// Slider automático de testimonios: avanza cada "delay" ms, se pausa con el mouse
// o el foco del teclado encima, y los puntos permiten saltar a un slide.
// La cantidad de slides sale del HTML: para sumar uno no hay que tocar el JS.
export function autoSlider(sliderSelector, delay = 7000) {
  const $slider = d.querySelector(sliderSelector);
  if (!$slider) return;

  const $track = $slider.querySelector(".slider_track");
  const $dots = $slider.querySelectorAll(".slider_dot");
  const total = $track.children.length;
  let current = 0;
  let timer;

  // Muestra el slide "index": mueve la pista entera y marca su punto
  const goTo = (index) => {
    // El módulo (%) hace que después del último vuelva al primero
    current = (index + total) % total;
    $track.style.transform = `translateX(-${current * 100}%)`;
    $dots.forEach(($dot, i) => $dot.setAttribute("aria-current", i === current));
  };

  // Arranca y detiene el avance automático.
  // start() limpia antes el timer anterior para no dejar dos intervalos corriendo
  const stop = () => clearInterval(timer);
  const start = () => {
    stop();
    timer = setInterval(() => goTo(current + 1), delay);
  };

  // Pausa mientras el mouse o el foco del teclado están sobre el slider
  $slider.addEventListener("mouseenter", stop);
  $slider.addEventListener("mouseleave", start);
  $slider.addEventListener("focusin", stop);
  $slider.addEventListener("focusout", start);

  // Clic en un punto: salta a ese slide
  d.addEventListener("click", (e) => {
    if (!e.target.matches(`${sliderSelector} .slider_dot`)) return;
    goTo([...$dots].indexOf(e.target));
  });

  goTo(0);
  start();
}
