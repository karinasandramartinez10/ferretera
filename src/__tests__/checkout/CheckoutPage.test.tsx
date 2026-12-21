import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import CheckoutPage from "../../app/(main)/checkout/CheckoutPage";
import { useOrderContext } from "../../context/order/useOrderContext";

vi.mock("next-auth/react", () => ({
  useSession: () => ({ data: null, status: "unauthenticated" }),
  signIn: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("next/dynamic", () => ({ default: () => () => null }));
vi.mock("notistack", () => ({ useSnackbar: () => ({ enqueueSnackbar: vi.fn() }) }));
vi.mock("../../api/quote", () => ({ createQuote: vi.fn() }));
vi.mock("../../hooks/user/fiscal/useUserFiscals", () => ({
  useUserFiscals: () => ({ profiles: [], loading: false }),
}));
vi.mock("../../hooks/user/fiscal/useFiscalMutations", () => ({
  useFiscalMutations: () => ({ create: vi.fn(), loading: false }),
}));
vi.mock("../../hooks/user/fiscal/useFiscalCatalogs", () => ({
  useFiscalCatalogs: () => ({ taxRegimes: [], cfdiUses: [] }),
}));
vi.mock("../../context/order/useOrderContext", () => ({ useOrderContext: vi.fn() }));

const emptyCartText = "Tu carrito está vacío.";

const mockOrder = (order: { isOrderReady: boolean }) => {
  vi.mocked(useOrderContext).mockReturnValue({
    orderItems: [],
    totalItems: 0,
    removeFromOrder: vi.fn(),
    clearOrder: vi.fn(),
    ...order,
  });
};

describe("CheckoutPage", () => {
  beforeEach(() => {
    vi.mocked(useOrderContext).mockReset();
  });

  it("no dice que el carrito está vacío mientras la orden guardada no se ha leído", () => {
    mockOrder({ isOrderReady: false });

    render(<CheckoutPage />);

    expect(screen.queryByText(emptyCartText)).not.toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("dice que el carrito está vacío cuando la orden ya se leyó y no trae productos", () => {
    mockOrder({ isOrderReady: true });

    render(<CheckoutPage />);

    expect(screen.getByText(emptyCartText)).toBeInTheDocument();
  });
});
