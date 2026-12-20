import { describe, it, expect, vi, beforeEach } from "vitest";
import { existsSync } from "fs";
import path from "path";
import { getMiddlewareMatchers } from "next/dist/build/analysis/get-page-static-info";
import middleware, { config } from "../../middleware";
import { auth } from "../../auth";

vi.mock("../../auth", () => ({ auth: vi.fn() }));

const origin = "http://localhost:3000";
// Compiled the same way Next compiles the matcher for the running app.
const matchers = getMiddlewareMatchers(config.matcher, {}).map(({ regexp }) => new RegExp(regexp));
const runsMiddleware = (pathname: string) => matchers.some((matcher) => matcher.test(pathname));

const visit = async (path: string, role?: string) => {
  vi.mocked(auth as () => Promise<unknown>).mockResolvedValue(role ? { user: { role } } : null);
  const response = await middleware({ nextUrl: new URL(path, origin) });
  return { passes: response.headers.get("x-middleware-next") === "1" };
};

const dottedProtectedRoutes = ["/admin/quotes/5.x", "/user/profile/history/5.x"];

describe("middleware matcher", () => {
  beforeEach(() => {
    vi.mocked(auth).mockReset();
  });

  it.each([
    ...dottedProtectedRoutes,
    "/admin/quotes/5",
    "/admin/products/a.b.c",
    "/user/profile/fiscal",
    "/user/x.png",
    "/",
    "/product/12",
    "/api/auth/session",
  ])("el middleware corre en %s", (pathname) => {
    expect(runsMiddleware(pathname)).toBe(true);
  });

  it.each(["/iso_texcoco.svg", "/images/placeholder.png", "/_next/static/chunks/main.js", "/favicon.ico"])(
    "el middleware no corre en el archivo estático %s",
    (pathname) => {
      expect(runsMiddleware(pathname)).toBe(false);
    }
  );

  it.each(["admin", "user"])("public/%s no existe, así que ahí no hay archivos estáticos que frenar", (folder) => {
    expect(existsSync(path.join(process.cwd(), "public", folder))).toBe(false);
  });

  it.each(dottedProtectedRoutes)("%s no deja pasar a quien no tiene sesión", async (pathname) => {
    expect(runsMiddleware(pathname)).toBe(true);
    expect((await visit(pathname)).passes).toBe(false);
  });

  it("/admin/quotes/5.x no deja pasar a un cliente", async () => {
    expect((await visit("/admin/quotes/5.x", "user")).passes).toBe(false);
  });

  it("/user/profile/history/5.x no deja pasar a un admin", async () => {
    expect((await visit("/user/profile/history/5.x", "admin")).passes).toBe(false);
  });
});
