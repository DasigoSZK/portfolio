const d = document;

// Mensajes de error de cada campo, según el tipo de error que informa
// la API de validación del navegador (input.validity)
const errorMessages = {
  name: {
    valueMissing: "Name is required",
    patternMismatch: "Only letters, spaces, apostrophes and hyphens",
  },
  phone: {
    valueMissing: "Phone is required",
    patternMismatch: "Only numbers, spaces, '+' and '-' (7 to 20 characters)",
  },
  email: {
    valueMissing: "Email is required",
    typeMismatch: "Please enter a valid email address",
    patternMismatch: "Please enter a valid email address",
  },
  message: {
    valueMissing: "Message is required",
    tooShort: "Message must be at least 10 characters long",
  },
};

export function contactFormValidations() {

  const $form = d.querySelector(".contact_form");
  if (!$form) return;

  const $fields = $form.querySelectorAll(".form_input input, .form_textarea textarea");
  const $loader = d.querySelector(".contact_loader");
  const $response = d.querySelector(".contact_response");
  const $submit = d.querySelector(".form_submit");

  // Crea un <span> de error debajo de cada campo y lo vincula al campo
  // con aria-describedby, para que los lectores de pantalla lo anuncien
  $fields.forEach($field => {
    const $error = d.createElement("span");
    $error.id = `${$field.name}-error`;
    // ".none" lo oculta hasta que ".is-active" lo muestre (ver styles.css)
    $error.classList.add("form_error", "none");
    $error.setAttribute("aria-live", "polite");
    $field.insertAdjacentElement("afterend", $error);
    $field.setAttribute("aria-describedby", $error.id);
  });

  // Valida un campo con la API nativa: muestra u oculta su mensaje de error
  // y devuelve true si el campo es válido
  function validateField($field) {
    const $error = d.getElementById(`${$field.name}-error`);
    const { validity } = $field;

    if (validity.valid) {
      $error.textContent = "";
      $error.classList.remove("is-active");
      $field.removeAttribute("aria-invalid");
      return true;
    }

    // Busca el primer tipo de error activo que tenga un mensaje definido
    const messages = errorMessages[$field.name] || {};
    const errorType = Object.keys(messages).find(type => validity[type]);

    $error.textContent = messages[errorType] || $field.validationMessage;
    $error.classList.add("is-active");
    $field.setAttribute("aria-invalid", "true");
    return false;
  }

  // Al salir de un campo, se valida
  $form.addEventListener("focusout", e => {
    if (e.target.matches(".form_input input, .form_textarea textarea")) validateField(e.target);
  });

  // Mientras se escribe, solo se re-valida si el campo ya tenía un error,
  // así el mensaje desaparece apenas se corrige
  $form.addEventListener("input", e => {
    if (e.target.getAttribute("aria-invalid") === "true") validateField(e.target);
  });

  // Al enviar: valida todos los campos y, si hay errores, enfoca el primero
  // y marca solo los campos inválidos con el borde rojo
  $form.addEventListener("submit", e => {
    e.preventDefault();

    const $invalidFields = [...$fields].filter($field => !validateField($field));

    if ($invalidFields.length > 0) {
      $invalidFields[0].focus();
      $invalidFields.forEach($field => {
        $field.classList.add("form-incomplete");
        setTimeout(() => $field.classList.remove("form-incomplete"), 1000);
      });
      return;
    }

    sendForm();
  });

  // Muestra el mensaje de resultado del envío durante unos segundos
  function showResponse(title, text) {
    const $title = d.createElement("h3");
    const $text = d.createElement("h3");
    $title.textContent = title;
    $text.textContent = text;
    $response.replaceChildren($title, $text);
    $response.classList.add("is-active");
    setTimeout(() => $response.classList.remove("is-active"), 4000);
  }

  // Envía el formulario a formsubmit.co
  async function sendForm() {

    // Muestra el loader y deshabilita el botón para evitar envíos duplicados
    $loader.classList.add("is-active");
    $submit.disabled = true;

    try {
      const res = await fetch("https://formsubmit.co/ajax/6dc6c1fe40c722a5ff65b6cf7fed8538", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData($form),
      });
      const json = await res.json();

      // formsubmit responde 200 aunque el envío falle (por ejemplo, si el correo
      // todavía no fue activado): hay que revisar también "success"
      if (!res.ok || String(json.success) !== "true") {
        throw new Error(json.message || `HTTP ${res.status}`);
      }

      // Solo se limpia el formulario si el mensaje se envió correctamente
      $form.reset();
      showResponse("Message sent!", "I'll get back to you soon 👾");

    } catch (err) {
      // Si falla, se conservan los datos escritos para poder reintentar
      console.error("Contact form error:", err);
      showResponse("Something went wrong", "Please try again later 🤖");

    } finally {
      $loader.classList.remove("is-active");
      $submit.disabled = false;
    }
  }
}
