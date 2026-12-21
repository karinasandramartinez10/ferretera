import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  loadOrderFromLocalStorage,
  saveOrderToLocalStorage,
} from "../../context/order/OrderActions";
import { OrderProvider } from "../../context/order/OrderProvider";
import { useOrderContext } from "../../context/order/useOrderContext";

const martillo = { product: { id: 1, name: "Martillo" }, quantity: 2 };
const taladro = { product: { id: "2", name: "Taladro" }, quantity: 1 };

const OrderProbe = () => {
  const { totalItems } = useOrderContext();
  return <p>productos: {totalItems}</p>;
};

describe("carrito guardado en el navegador", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("lee la orden guardada", () => {
    localStorage.setItem("orderItems", JSON.stringify([martillo, taladro]));

    expect(loadOrderFromLocalStorage()).toEqual([martillo, taladro]);
  });

  it("devuelve una orden vacía si no hay nada guardado", () => {
    expect(loadOrderFromLocalStorage()).toEqual([]);
  });

  it.each([
    ["texto que no es JSON", "{roto"],
    ["un objeto en lugar de una lista", JSON.stringify({ orderItems: [martillo] })],
    ["un número", "42"],
    ["null", "null"],
  ])("descarta y borra lo guardado cuando es %s", (_case, saved) => {
    localStorage.setItem("orderItems", saved);

    expect(loadOrderFromLocalStorage()).toEqual([]);
    expect(localStorage.getItem("orderItems")).toBeNull();
  });

  it("conserva los productos válidos y descarta los dañados", () => {
    localStorage.setItem(
      "orderItems",
      JSON.stringify([
        martillo,
        null,
        "martillo",
        { quantity: 3 },
        { product: {}, quantity: 1 },
        { product: { id: 3 }, quantity: "abc" },
        { product: { id: 4 }, quantity: 0 },
        { product: { id: 5 }, quantity: 1.5 },
        { product: { id: 6, name: "Pinza" }, quantity: "4" },
        { product: { id: 7, name: {} }, quantity: 1 },
        { product: { id: 1, name: "Martillo" }, quantity: 9 },
        { product: { id: "6", name: "Pinza" }, quantity: 1 },
      ])
    );

    expect(loadOrderFromLocalStorage()).toEqual([
      martillo,
      { product: { id: 6, name: "Pinza" }, quantity: 4 },
    ]);
  });

  it("devuelve una orden vacía si el navegador bloquea el almacenamiento", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });

    expect(loadOrderFromLocalStorage()).toEqual([]);
  });

  it("no truena si el almacenamiento está lleno al guardar", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("full", "QuotaExceededError");
    });

    expect(() => saveOrderToLocalStorage([martillo])).not.toThrow();
  });

  it.each([
    ["texto que no es JSON", "{roto"],
    ["productos sin datos", JSON.stringify([{ quantity: 3 }, null])],
  ])("la tienda sigue mostrándose con un carrito guardado dañado: %s", async (_case, saved) => {
    localStorage.setItem("orderItems", saved);

    render(
      <OrderProvider>
        <main>Catálogo</main>
        <OrderProbe />
      </OrderProvider>
    );

    expect(screen.getByText("Catálogo")).toBeInTheDocument();
    expect(await screen.findByText("productos: 0")).toBeInTheDocument();
    expect(localStorage.getItem("orderItems")).toBeNull();
  });

  it("la tienda conserva los productos válidos y deja de guardar los dañados", async () => {
    localStorage.setItem("orderItems", JSON.stringify([martillo, { quantity: 3 }, null]));

    render(
      <OrderProvider>
        <OrderProbe />
      </OrderProvider>
    );

    expect(await screen.findByText("productos: 2")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("orderItems") as string)).toEqual([martillo]);
  });
});
