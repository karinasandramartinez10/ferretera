"use client";

import { useSession } from "next-auth/react";
import BrandCarousel from "./BrandCarousel";
import Products from "./Products";

export const MainPage = ({ brands = [], products = [] }) => {
  // The session is read in the browser so the home page can be served static.
  // Admins see the product list until their session resolves.
  const { data: session } = useSession();
  const role = session?.user?.role;
  const isAdmin = role === "admin" || role === "superadmin";

  const representativeProducts = Array.isArray(products)
    ? products.map((group) => group.variants[0])
    : [];

  return (
    <>
      <BrandCarousel brands={brands} />
      {!isAdmin && <Products products={representativeProducts} />}
    </>
  );
};
