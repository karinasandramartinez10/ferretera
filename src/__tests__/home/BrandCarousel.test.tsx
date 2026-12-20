import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import BrandCarousel from "../../app/(main)/BrandCarousel";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("react-slick", () => ({ default: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("../../components/BannerCard", () => ({
  BannerCard: ({ publicId }: { publicId?: string }) => <div>marca {publicId}</div>,
}));

describe("BrandCarousel", () => {
  it("muestra las marcas", () => {
    render(<BrandCarousel brands={[{ id: 1, codeName: "truper", File: { publicId: "truper-logo" } }]} />);

    expect(screen.getByRole("heading", { name: "Marcas" })).toBeInTheDocument();
    expect(screen.getByText("marca truper-logo")).toBeInTheDocument();
  });

  it.each([
    ["no hay marcas", []],
    ["llega el error de la API en lugar de la lista", { error: "Failed to fetch data" }],
    ["no llega nada", undefined],
  ])("no muestra la sección ni falla cuando %s", (_case, brands) => {
    const { container } = render(<BrandCarousel brands={brands} />);

    expect(container).toBeEmptyDOMElement();
  });
});
