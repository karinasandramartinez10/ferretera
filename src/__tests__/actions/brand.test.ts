import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getBrandsServer } from "../../actions/brand";

const brands = [{ id: 1, name: "Truper", codeName: "truper" }];

const respondWith = (status: number, body: unknown) =>
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }))
  );

describe("getBrandsServer", () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("devuelve las marcas cuando la API responde bien", async () => {
    respondWith(200, { data: { brands } });

    expect(await getBrandsServer()).toEqual(brands);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it.each([404, 500, 503])("devuelve un arreglo vacío y deja el error en el log si la API responde %s", async (status) => {
    respondWith(status, { error: { code: "X" } });

    expect(await getBrandsServer()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith(expect.stringContaining("getBrandsServer"), status);
  });

  it.each([{}, { data: null }, { data: { brands: null } }, { data: { brands: { error: "x" } } }])(
    "devuelve un arreglo vacío y lo deja en el log si la respuesta no trae una lista: %j",
    async (body) => {
      respondWith(200, body);

      expect(await getBrandsServer()).toEqual([]);
      expect(consoleError).toHaveBeenCalledWith(expect.stringContaining("Invalid payload"));
    }
  );

  it("devuelve un arreglo vacío y deja en el log la causa si no hay red", async () => {
    const networkError = new TypeError("fetch failed", { cause: { code: "ECONNREFUSED" } });
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(networkError));

    expect(await getBrandsServer()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith(expect.stringContaining("Request failed"), networkError);
  });

  it("devuelve un arreglo vacío y lo deja en el log si la respuesta no es JSON", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("<html>502</html>", { status: 200 })));

    expect(await getBrandsServer()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith(expect.stringContaining("Request failed"), expect.any(SyntaxError));
  });
});
