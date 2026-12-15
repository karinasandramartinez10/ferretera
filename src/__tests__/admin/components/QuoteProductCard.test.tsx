import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import QuoteProductCard from "@/app/(admin)/admin/components/quote-detail/QuoteProductCard";

const product = {
  id: 1,
  name: "escalera de extensión",
  code: "ESC-16",
  brand: { id: 1, name: "byp" },
  Files: [{ publicId: "production/public/products/escalera" }],
  QuoteProduct: { quantity: 2 },
} as any;

vi.stubEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "test-cloud");

describe("QuoteProductCard", () => {
  it("tells the browser the image is card-sized, not full-screen", () => {
    render(<QuoteProductCard product={product} />);

    const img = screen.getByRole("img", { name: product.name });
    expect(img.getAttribute("sizes")).toBe("(max-width: 600px) 100vw, 320px");
  });
});
