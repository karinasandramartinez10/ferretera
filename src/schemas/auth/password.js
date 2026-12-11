import * as yup from "yup";

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 16;

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

export const passwordSchema = yup
  .string()
  .min(PASSWORD_MIN_LENGTH, `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres`)
  .max(
    PASSWORD_MAX_LENGTH,
    `La contraseña debe tener como máximo ${PASSWORD_MAX_LENGTH} caracteres`
  )
  .matches(
    passwordRegex,
    "La contraseña debe tener al menos una mayúscula, una minúscula y un número"
  );
