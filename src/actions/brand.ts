"use server";

import type { Brand } from "../types/catalog";

export async function getBrandsServer(): Promise<Brand[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/v1/brands?size=1000`, {
      cache: "force-cache",
    });

    if (!res.ok) {
      console.error("[getBrandsServer] Non-OK response. Falling back to []", res.status);
      return [];
    }

    const response = await res.json();
    const brands = response?.data?.brands;
    if (!Array.isArray(brands)) {
      console.error("[getBrandsServer] Invalid payload shape. Using []");
      return [];
    }

    return brands;
  } catch (error) {
    // fetch reports a network failure as "fetch failed"; the reason is in its cause.
    console.error("[getBrandsServer] Request failed. Using []", error);
    return [];
  }
}
