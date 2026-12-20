import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductCard } from "../../components/ProductCard";

vi.mock("../../context/order/useOrderContext", () => ({
  useOrderContext: () => ({ addToOrder: vi.fn() }),
}));
vi.mock("../../app/(main)/product/[id]/ProductImage", () => ({ default: () => null }));

const product = { id: 42, name: "martillo", code: "M-1", description: "de uña" };

describe("ProductCard", () => {
  it("'Ver más' es un enlace a la página del producto", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole("link", { name: "Ver más" })).toHaveAttribute("href", "/product/42");
  });

  it("no muestra los botones cuando se piden ocultos", () => {
    render(<ProductCard product={product} showBtns={false} />);

    expect(screen.queryByRole("link", { name: "Ver más" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Añadir a la orden" })).not.toBeInTheDocument();
  });
});
