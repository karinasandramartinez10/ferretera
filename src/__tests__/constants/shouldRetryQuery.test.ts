import { describe, it, expect, vi } from "vitest";
import { shouldRetryQuery } from "../../constants/queryConfig";
import { createApiError } from "../../utils/apiError";
import privateApi from "../../config/private";
import { fetchQuoteById } from "../../api/quote";
import { getFavorites } from "../../api/favorites";

vi.mock("../../config/private", () => ({ default: { get: vi.fn() } }));

describe("shouldRetryQuery", () => {
  it.each([401, 429])("no reintenta un %s que llega como error de axios", (status) => {
    expect(shouldRetryQuery(0, { response: { status } })).toBe(false);
  });

  it.each([401, 429])("no reintenta un %s que llega como ApiError", (status) => {
    expect(shouldRetryQuery(0, createApiError({ response: { status, data: {} } }))).toBe(false);
  });

  it.each([
    ["un 500", { response: { status: 500 } }],
    ["un error de red", new Error("Network Error")],
  ])("reintenta %s hasta dos veces", (_case, error) => {
    expect(shouldRetryQuery(0, error)).toBe(true);
    expect(shouldRetryQuery(1, error)).toBe(true);
    expect(shouldRetryQuery(2, error)).toBe(false);
  });

  it.each([
    ["fetchQuoteById", () => fetchQuoteById("1")],
    ["getFavorites", () => getFavorites()],
  ])("no reintenta el 401 que lanza %s cuando la sesión caducó", async (_name, query) => {
    vi.mocked(privateApi.get).mockRejectedValue({ response: { status: 401, data: {} } });

    const error = await query().catch((e: unknown) => e);

    expect(shouldRetryQuery(0, error)).toBe(false);
  });
});
