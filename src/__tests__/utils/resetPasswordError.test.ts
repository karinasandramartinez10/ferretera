import { describe, it, expect } from "vitest";
import {
  getResetPasswordErrorMessage,
  INVALID_RESET_LINK_MESSAGE,
  TOO_MANY_RESET_ATTEMPTS_MESSAGE,
  GENERIC_RESET_ERROR_MESSAGE,
} from "../../utils/resetPasswordError";

describe("getResetPasswordErrorMessage", () => {
  it("explains an invalid or expired link", () => {
    expect(
      getResetPasswordErrorMessage(
        new Error("No se pudo restablecer la contraseña. El enlace es inválido o expiró.")
      )
    ).toBe(INVALID_RESET_LINK_MESSAGE);
  });

  it("explains the rate limit", () => {
    expect(
      getResetPasswordErrorMessage(
        new Error("Demasiados intentos de cambio de contraseña. Intente de nuevo en 15 minutos.")
      )
    ).toBe(TOO_MANY_RESET_ATTEMPTS_MESSAGE);
  });

  it.each([new Error("Something went wrong."), new Error("Network Error"), undefined])(
    "falls back to the generic message for %s",
    (error) => {
      expect(getResetPasswordErrorMessage(error)).toBe(GENERIC_RESET_ERROR_MESSAGE);
    }
  );
});
