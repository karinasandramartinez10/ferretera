import { describe, it, expect } from "vitest";
import { getAuthErrorMessage } from "../../utils/authError";

const defaultMessage = "Intenta de nuevo. Si el problema sigue, escríbenos.";

describe("getAuthErrorMessage", () => {
  it.each([
    [
      "Configuration",
      "Tuvimos un problema de nuestro lado para iniciar tu sesión. Intenta de nuevo en unos minutos.",
    ],
    ["AccessDenied", "Esta cuenta no tiene permiso para entrar."],
  ])("explica el motivo de %s", (code, message) => {
    expect(getAuthErrorMessage(code)).toBe(message);
  });

  it.each([undefined, "", "Default", "toString", "<b>Tu cuenta fue bloqueada</b>", ["Configuration"]])(
    "usa el mensaje general para %s y nunca repite el texto de la URL",
    (code) => {
      expect(getAuthErrorMessage(code)).toBe(defaultMessage);
    }
  );
});
