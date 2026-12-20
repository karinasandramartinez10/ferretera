import { describe, it, expect, vi } from "vitest";
import { readdirSync } from "fs";
import path from "path";
import { redirect } from "next/navigation";
import ProfileIndexPage from "../../app/(user)/user/profile/page";

vi.mock("next/navigation", () => ({ redirect: vi.fn() }));

describe("/user/profile", () => {
  it("redirige a una ruta que existe: los datos fiscales del perfil", () => {
    ProfileIndexPage();

    const target = vi.mocked(redirect).mock.calls[0][0];
    expect(target).toBe("/user/profile/fiscal");
    const targetFiles = readdirSync(path.resolve(__dirname, "../../app/(user)", `.${target}`));
    expect(targetFiles.some((file) => /^page\.(js|jsx|ts|tsx)$/.test(file))).toBe(true);
  });
});
