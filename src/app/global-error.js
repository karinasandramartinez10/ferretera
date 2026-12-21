"use client";

import { useEffect } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { mainTheme } from "../theme/mainTheme";
import { ErrorUI } from "../components/Error";

// error.js renders inside the root layout, so it cannot catch a failure in the
// layout or in its providers (order, session, socket, notifications). This page
// replaces the whole document, which is why it brings its own <html>, <body>
// and theme. The button reloads the page instead of calling reset(): it also
// recovers when the failure was an old bundle still open after a deploy.
export default function GlobalError({ error }) {
  useEffect(() => {
    console.error("Root layout error:", error);
  }, [error]);

  return (
    <html lang="es">
      <body>
        <ThemeProvider theme={mainTheme}>
          <CssBaseline />
          <ErrorUI
            message="Algo salió mal. Intenta de nuevo."
            onRetry={() => window.location.reload()}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
