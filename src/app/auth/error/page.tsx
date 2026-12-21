import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { getAuthErrorMessage } from "../../../utils/authError";

export const metadata = {
  title: "No pudimos iniciar tu sesión",
};

type AuthErrorPageProps = {
  searchParams?: { error?: string | string[] };
};

const AuthErrorPage = ({ searchParams }: AuthErrorPageProps) => {
  return (
    <Stack component="main" alignItems="center" gap={2} margin={3} textAlign="center">
      <Typography variant="h3" component="h1">
        No pudimos iniciar tu sesión
      </Typography>
      <Typography variant="body1">{getAuthErrorMessage(searchParams?.error)}</Typography>
      <Button component={Link} href="/auth/login" variant="contained">
        Volver a iniciar sesión
      </Button>
    </Stack>
  );
};

export default AuthErrorPage;
