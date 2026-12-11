import { describe, it, expect } from "vitest";
import { passwordSchema } from "../../schemas/auth/password";
import { ResetPasswordSchema } from "../../schemas/auth/resetPassword";

const errorFor = (schema: any, value: unknown) => {
  try {
    schema.validateSync(value);
    return null;
  } catch (error) {
    return (error as Error).message;
  }
};

describe("passwordSchema", () => {
  it.each(["ValidPass1", "Abcdefg1", "Abcdefghijklmn1Z"])("accepts %s", (password) => {
    expect(errorFor(passwordSchema, password)).toBeNull();
  });

  it.each([
    ["Abc1", "al menos 8 caracteres"],
    ["Abcdefghijklmno12", "como máximo 16 caracteres"],
    ["validpass1", "una mayúscula, una minúscula y un número"],
    ["VALIDPASS1", "una mayúscula, una minúscula y un número"],
    ["ValidPass", "una mayúscula, una minúscula y un número"],
  ])("rejects %s with a message that says what to fix", (password, hint) => {
    expect(errorFor(passwordSchema, password)).toContain(hint);
  });
});

describe("ResetPasswordSchema", () => {
  it("accepts matching passwords that follow the rule", () => {
    expect(
      errorFor(ResetPasswordSchema, {
        password: "ValidPass1",
        confirmPassword: "ValidPass1",
      })
    ).toBeNull();
  });

  it("rejects a password the API would reject", () => {
    expect(
      errorFor(ResetPasswordSchema, {
        password: "validpass1",
        confirmPassword: "validpass1",
      })
    ).toContain("mayúscula");
  });

  it("requires the password", () => {
    let errors: string[] = [];
    try {
      ResetPasswordSchema.validateSync(
        { password: "", confirmPassword: "" },
        { abortEarly: false }
      );
    } catch (error) {
      errors = (error as { errors: string[] }).errors;
    }
    expect(errors).toContain("Contraseña requerida");
  });
});
