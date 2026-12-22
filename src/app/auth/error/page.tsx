import { Button, Stack, Typography } from "@mui/material";
import { getAuthErrorMessage } from "../../../utils/authError";

export const metadata = {
  title: "No pudimos iniciar tu sesión",
};

type AuthErrorPageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

const AuthErrorPage = async ({ searchParams }: AuthErrorPageProps) => {
  const { error } = await searchParams;
  return (
    <Stack component="main" alignItems="center" gap={2} margin={3} textAlign="center">
      <Typography variant="h3" component="h1">
        No pudimos iniciar tu sesión
      </Typography>
      <Typography variant="body1">{getAuthErrorMessage(error)}</Typography>
      {/* A plain href: a server component cannot hand next/link to the client
          Button as its component. */}
      <Button href="/auth/login" variant="contained">
        Volver a iniciar sesión
      </Button>
    </Stack>
  );
};

export default AuthErrorPage;
