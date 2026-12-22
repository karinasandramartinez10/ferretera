import { getBrandsServer } from "../../../../actions/brand";
import BrandProductsPage from "./BrandProductsPage";

// Static until an admin edit calls revalidatePath (src/actions/revalidate.ts).
export const revalidate = false;

export async function generateStaticParams() {
  if (process.env.VERCEL_ENV === "preview") return [];

  const brands = await getBrandsServer();
  if (!Array.isArray(brands)) return [];
  return brands.map((brand) => ({
    name: brand.codeName,
  }));
}

export default async function Page() {
  return <BrandProductsPage />;
}
