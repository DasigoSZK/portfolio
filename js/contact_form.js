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

  const $fields = $form.querySelectorAll("input[name], textarea[name]");
  const $loader = d.querySelector(".contact_loader");
  const $response = d.querySelector(".contact_response");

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
    if (e.target.matches("input[name], textarea[name]")) validateField(e.target);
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

  // Envía el formulario a formsubmit.co
  function sendForm() {

    $loader.classList.add("is-active");

    fetch("https://formsubmit.co/ajax/marioyxyluigi@gmail.com", {
      method: "POST",
      body: new FormData($form)
    })
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(json => {
        console.log(json)
        $loader.classList.remove("is-active");
        $response.innerHTML = `
        <h3>¡Email sent!</h3>
        <h3>👾I'll contact you soon👾</h3>
        `;
        $response.classList.add("is-active");
      })
      .catch(err => {
        console.log(err);
        $loader.classList.remove("is-active");
        $response.innerHTML = `
        <h3>🤖Ocurrió un error🤖</h3>
        <h3>Vuelve a intentarlo mas tarde...</h3>
        `;;
        $response.classList.add("is-active");
      })
      .finally(() => {
        setTimeout(() => {
          $response.classList.remove("is-active");
        }, 3000)
        $form.reset();
      })
  }
}
