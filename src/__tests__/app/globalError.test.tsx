import { Component, type ReactNode } from "react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import GlobalError from "../../app/global-error";
import { OrderProvider } from "../../context/order/OrderProvider";
import * as OrderActions from "../../context/order/OrderActions";

// Stands in for the boundary Next puts above the root layout in production,
// which renders app/global-error.js when anything inside the layout throws.
class RootBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) return <GlobalError error={this.state.error} />;
    return this.props.children;
  }
}

describe("pantalla de error global", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("trae su propio <html> y <body>, porque reemplaza el layout raíz", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const html = renderToStaticMarkup(<GlobalError error={new Error("x")} />);

    expect(html).toMatch(/^<html lang="es"><head><\/head><body>/);
    expect(html).toContain("Algo salió mal. Intenta de nuevo.");
    expect(html).toContain("Recargar");
  });

  it("muestra el error con opción de reintentar cuando un provider del layout falla", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(OrderActions, "loadOrderFromLocalStorage").mockImplementation(() => {
      throw new Error("provider roto");
    });

    render(
      <RootBoundary>
        <OrderProvider>
          <main>Catálogo</main>
        </OrderProvider>
      </RootBoundary>
    );

    expect(await screen.findByText("Algo salió mal. Intenta de nuevo.")).toBeInTheDocument();
    expect(screen.queryByText("Catálogo")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Recargar" })).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(
      "Root layout error:",
      expect.objectContaining({ message: "provider roto" })
    );
  });

  it("el botón recarga la página", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const reload = vi.fn();
    vi.stubGlobal("location", { ...window.location, reload });

    render(<GlobalError error={new Error("x")} />);
    fireEvent.click(screen.getByRole("button", { name: "Recargar" }));

    expect(reload).toHaveBeenCalledTimes(1);
  });
});
