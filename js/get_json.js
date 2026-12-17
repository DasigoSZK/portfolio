// Descarga un archivo JSON y devuelve su contenido ya convertido (array u objeto).
// La ruta se resuelve desde la página HTML, no desde este archivo.
// Si falla, lanza el error para que lo maneje quien llama.
export async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} al cargar ${url}`);

  return res.json();
}
