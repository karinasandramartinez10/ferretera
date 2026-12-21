import { describe, it, expect, vi, beforeEach } from "vitest";
import middleware from "../../middleware";
import { auth } from "../../auth";

vi.mock("../../auth", () => ({ auth: vi.fn() }));

const origin = "http://localhost:3000";

const visit = async (path: string, role?: string) => {
  vi.mocked(auth as () => Promise<unknown>).mockResolvedValue(role ? { user: { role } } : null);
  const response = await middleware({ nextUrl: new URL(path, origin) });
  const location = response.headers.get("location");
  return {
    passes: response.headers.get("x-middleware-next") === "1",
    redirectsTo: location ? location.replace(origin, "") : null,
  };
};

describe("middleware", () => {
  beforeEach(() => {
    vi.mocked(auth).mockReset();
  });

  describe("/auth/error", () => {
    it("deja pasar a quien no tiene sesión, con el motivo del error", async () => {
      expect(await visit("/auth/error?error=Configuration")).toEqual({
        passes: true,
        redirectsTo: null,
      });
    });

    it.each(["user", "admin", "superadmin"])("deja pasar a quien tiene sesión de %s", async (role) => {
      expect((await visit("/auth/error", role)).passes).toBe(true);
    });
  });

  describe("/user/profile", () => {
    it.each(["/user/profile", "/user/profile/fiscal"])("deja pasar al cliente con sesión a %s", async (path) => {
      expect((await visit(path, "user")).passes).toBe(true);
    });

    it.each([undefined, "admin", "superadmin"])("no deja pasar a quien no es cliente (%s)", async (role) => {
      const result = await visit("/user/profile", role);
      expect(result.passes).toBe(false);
      expect(result.redirectsTo).not.toBeNull();
    });
  });

  describe("rutas públicas y privadas", () => {
    it.each(["/", "/checkout", "/product/12", "/privacy-statement"])("deja pasar sin sesión a %s", async (path) => {
      expect((await visit(path)).passes).toBe(true);
    });

    it("manda al login, recordando a dónde iba, a quien entra sin sesión a una ruta que no es pública", async () => {
      expect((await visit("/ruta-privada?x=1")).redirectsTo).toBe(
        "/auth/login?callbackUrl=%2Fruta-privada%3Fx%3D1"
      );
    });

    it("no deja pasar al cliente a las cotizaciones del admin", async () => {
      expect((await visit("/admin/quotes", "user")).passes).toBe(false);
    });

    it("saca del login a quien ya tiene sesión", async () => {
      expect((await visit("/auth/login", "user")).redirectsTo).toBe("/");
    });
  });
});
