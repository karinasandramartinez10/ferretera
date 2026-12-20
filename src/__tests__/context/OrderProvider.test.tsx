import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { OrderProvider } from "../../context/order/OrderProvider";
import { useOrderContext } from "../../context/order/useOrderContext";

const savedOrder = [
  { product: { id: 1, name: "Martillo" }, quantity: 2 },
  { product: { id: 2, name: "Taladro" }, quantity: 3 },
];

const OrderProbe = () => {
  const { totalItems, isOrderReady } = useOrderContext();
  return (
    <p>
      {isOrderReady ? "lista" : "cargando"}: {totalItems}
    </p>
  );
};

describe("OrderProvider", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renderiza a sus hijos en el servidor, con la orden todavía sin leer", () => {
    const html = renderToString(
      <OrderProvider>
        <main>Catálogo</main>
        <OrderProbe />
      </OrderProvider>
    );

    expect(html).toContain("Catálogo");
    expect(html).toContain("cargando");
  });

  it("carga la orden guardada en el navegador y avisa que ya está lista", async () => {
    localStorage.setItem("orderItems", JSON.stringify(savedOrder));

    render(
      <OrderProvider>
        <OrderProbe />
      </OrderProvider>
    );

    expect(await screen.findByText("lista: 5")).toBeInTheDocument();
  });

  it("nunca borra ni vacía la orden guardada al montar", async () => {
    localStorage.setItem("orderItems", JSON.stringify(savedOrder));
    const removeItem = vi.spyOn(Storage.prototype, "removeItem");
    const setItem = vi.spyOn(Storage.prototype, "setItem");

    render(
      <OrderProvider>
        <OrderProbe />
      </OrderProvider>
    );

    await screen.findByText("lista: 5");
    expect(removeItem).not.toHaveBeenCalled();
    for (const [, value] of setItem.mock.calls) {
      expect(JSON.parse(value)).toEqual(savedOrder);
    }
    expect(JSON.parse(localStorage.getItem("orderItems") as string)).toEqual(savedOrder);
  });

  it("hidrata el HTML del servidor sin diferencias y luego carga la orden", async () => {
    localStorage.setItem("orderItems", JSON.stringify(savedOrder));
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const tree = (
      <OrderProvider>
        <OrderProbe />
      </OrderProvider>
    );
    const container = document.createElement("div");
    container.innerHTML = renderToString(tree);
    document.body.appendChild(container);

    let root: ReturnType<typeof hydrateRoot>;
    await act(async () => {
      root = hydrateRoot(container, tree);
    });

    expect(consoleError).not.toHaveBeenCalled();
    expect(container.textContent).toBe("lista: 5");

    act(() => root.unmount());
    container.remove();
  });

  it("marca la orden como lista aunque no haya nada guardado", async () => {
    render(
      <OrderProvider>
        <OrderProbe />
      </OrderProvider>
    );

    expect(await screen.findByText("lista: 0")).toBeInTheDocument();
  });
});
