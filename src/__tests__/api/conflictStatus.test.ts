import { describe, it, expect, vi, beforeEach } from "vitest";
import privateApi from "../../config/private";
import { createBrand, updateBrand } from "../../api/admin/brands";
import { createCategory, updateCategory } from "../../api/category";
import { createSubcategory, updateSubcategory } from "../../api/subcategories";

vi.mock("../../config/private", () => ({ default: { post: vi.fn(), put: vi.fn() } }));
vi.mock("../../config", () => ({ default: { get: vi.fn() }, api: { get: vi.fn() } }));

const conflict = { response: { status: 409, data: { message: "Ya existe" } } };

describe("crear y editar marcas, categorías y subcategorías", () => {
  beforeEach(() => {
    vi.mocked(privateApi.post).mockRejectedValue(conflict);
    vi.mocked(privateApi.put).mockRejectedValue(conflict);
  });

  it.each([
    ["createBrand", () => createBrand(new FormData())],
    ["updateBrand", () => updateBrand("1", new FormData())],
    ["createCategory", () => createCategory({ name: "x" } as never)],
    ["updateCategory", () => updateCategory("1", { name: "x" } as never)],
    ["createSubcategory", () => createSubcategory({ name: "x" } as never)],
    ["updateSubcategory", () => updateSubcategory("1", { name: "x" } as never)],
  ])(
    "%s conserva el 409 para que la pantalla avise que el nombre ya existe",
    async (_name, call) => {
      await expect(call()).rejects.toMatchObject({ status: 409, message: "Ya existe" });
    }
  );
});
