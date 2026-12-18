// Valida los datos del formulario. Devuelve un objeto con los errores por campo
// (vacío = todo correcto). Es una función pura: fácil de testear (Fase 3).

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLead({ name = "", email = "", message = "" }) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Escribe tu nombre (mínimo 2 caracteres).";
  } else if (name.trim().length > 100) {
    errors.name = "El nombre es demasiado largo.";
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Introduce un email válido.";
  }

  if (message.length > 1000) {
    errors.message = "El mensaje no puede superar los 1000 caracteres.";
  }

  return errors;
}
