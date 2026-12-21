"use client";

import { useEffect } from "react";
import { ErrorUI } from "../components/Error";

export default function RootError({ error, reset }) {
  useEffect(() => {
    console.error("Page error:", error);
  }, [error]);

  return <ErrorUI message="Algo salió mal. Intenta de nuevo." onRetry={reset} />;
}
