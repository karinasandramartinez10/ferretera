const DEFAULT_MESSAGE = "Intenta de nuevo. Si el problema sigue, escríbenos.";

const MESSAGES: Record<string, string> = {
  Configuration:
    "Tuvimos un problema de nuestro lado para iniciar tu sesión. Intenta de nuevo en unos minutos.",
  AccessDenied: "Esta cuenta no tiene permiso para entrar.",
};

// Only known codes get their own message: the param comes from the URL, so its
// text is never shown as is.
export const getAuthErrorMessage = (code: unknown): string =>
  typeof code === "string" && Object.hasOwn(MESSAGES, code) ? MESSAGES[code] : DEFAULT_MESSAGE;
