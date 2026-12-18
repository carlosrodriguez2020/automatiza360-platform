// Valida el cuerpo de POST /api/leads (reglas definidas en backend/API.md).
// Función pura: no toca la base de datos ni Express, por eso es fácil de testear.
//
// Devuelve { errors, data }:
//   errors -> un mensaje por campo inválido ({} si todo está bien)
//   data   -> los valores limpios (con trim y valores por defecto) listos para guardar

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 150,
  messageMax: 1000,
};

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateLead(body) {
  // Si el body no es un objeto (undefined, null, texto, array...), todos los campos requeridos fallan.
  const input = isPlainObject(body) ? body : {};
  const errors = {};

  // name
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (typeof input.name !== "string" || name.length < LIMITS.nameMin) {
    errors.name = `Name is required (min ${LIMITS.nameMin} characters)`;
  } else if (name.length > LIMITS.nameMax) {
    errors.name = `Name must be at most ${LIMITS.nameMax} characters`;
  }

  // email
  const email = typeof input.email === "string" ? input.email.trim() : "";
  if (typeof input.email !== "string" || !EMAIL_REGEX.test(email)) {
    errors.email = "A valid email is required";
  } else if (email.length > LIMITS.emailMax) {
    errors.email = `Email must be at most ${LIMITS.emailMax} characters`;
  }

  // message (opcional)
  let message = null;
  if (input.message !== undefined && input.message !== null) {
    if (typeof input.message !== "string") {
      errors.message = "Message must be text";
    } else {
      const trimmed = input.message.trim();
      if (trimmed.length > LIMITS.messageMax) {
        errors.message = `Message must be at most ${LIMITS.messageMax} characters`;
      } else {
        message = trimmed === "" ? null : trimmed;
      }
    }
  }

  // subscribed (opcional, por defecto false)
  let subscribed = false;
  if (input.subscribed !== undefined) {
    if (typeof input.subscribed !== "boolean") {
      errors.subscribed = "Subscribed must be true or false";
    } else {
      subscribed = input.subscribed;
    }
  }

  return { errors, data: { name, email, message, subscribed } };
}
