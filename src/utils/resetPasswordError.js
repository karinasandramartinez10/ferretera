export const INVALID_RESET_LINK_MESSAGE =
  "El enlace para cambiar tu contraseña es inválido o ya expiró. Pide uno nuevo en «¿Olvidaste tu contraseña?».";

export const TOO_MANY_RESET_ATTEMPTS_MESSAGE =
  "Hiciste demasiados intentos. Espera 15 minutos y vuelve a intentarlo.";

export const GENERIC_RESET_ERROR_MESSAGE =
  "Hubo un error al restablecer tu contraseña. Intenta de nuevo.";

export const getResetPasswordErrorMessage = (error) => {
  const message = error?.message ?? "";
  if (/enlace/i.test(message)) return INVALID_RESET_LINK_MESSAGE;
  if (/demasiados intentos/i.test(message)) {
    return TOO_MANY_RESET_ATTEMPTS_MESSAGE;
  }
  return GENERIC_RESET_ERROR_MESSAGE;
};
