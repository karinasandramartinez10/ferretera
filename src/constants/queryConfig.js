/**
 * Tiempos de stale por categoría de dato.
 *
 * STATIC: Datos que rara vez cambian (catálogos, menú de navegación).
 * DYNAMIC: Datos que cambian con acciones del usuario pero no en tiempo real.
 * FREQUENT: Datos que cambian frecuentemente o dependen de filtros del momento.
 */
const minutes = (n) => n * 60 * 1000;

export const staleTimes = {
  IMMUTABLE: Infinity,
  STATIC: minutes(10),
  DYNAMIC: minutes(5),
  FREQUENT: minutes(2),
};

export const gcTimes = {
  IMMUTABLE: Infinity,
  LONG: minutes(30),
  SHORT: minutes(10),
};

// Retrying a rate-limited or unauthorized request only adds to the pile of
// requests that caused it.
export const shouldRetryQuery = (failureCount, error) => {
  const status = error?.status ?? error?.response?.status;
  if (status === 429 || status === 401) return false;
  return failureCount < 2;
};
