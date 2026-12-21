import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { useSession } from "next-auth/react";
import { MainPage } from "../../app/(main)/MainPage";

vi.mock("next-auth/react", () => ({ useSession: vi.fn() }));
vi.mock("../../app/(main)/BrandCarousel", () => ({ default: () => <div>marcas</div> }));
vi.mock("../../app/(main)/Products", () => ({ default: () => <div>productos</div> }));

const renderAs = (session: { data: unknown; status: string }) => {
  vi.mocked(useSession as () => unknown).mockReturnValue(session);
  render(<MainPage />);
};

describe("MainPage", () => {
  it.each([
    ["mientras la sesión se resuelve", { data: undefined, status: "loading" }],
    ["sin sesión", { data: null, status: "unauthenticated" }],
    ["a un cliente", { data: { user: { role: "user" } }, status: "authenticated" }],
  ])("muestra los productos %s", (_case, session) => {
    renderAs(session);

    expect(screen.getByText("productos")).toBeInTheDocument();
  });

  it.each(["admin", "superadmin"])("no muestra los productos a un %s", (role) => {
    renderAs({ data: { user: { role } }, status: "authenticated" });

    expect(screen.queryByText("productos")).not.toBeInTheDocument();
    expect(screen.getByText("marcas")).toBeInTheDocument();
  });
});
