import * as yup from "yup";
import { passwordSchema } from "./password";

export const ResetPasswordSchema = yup.object().shape({
  password: passwordSchema
    .transform((x) => (x === "" ? undefined : x))
    .required("Contraseña requerida"),
  confirmPassword: yup
    .string()
    .transform((x) => (x === "" ? undefined : x))
    .required("Se requiere confirmar contraseña")
    .oneOf([yup.ref("password")], "Las contraseñas deben coincidir"),
});
