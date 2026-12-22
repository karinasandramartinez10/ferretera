import { getProductTypeSlugsServer } from "../../../../actions/productTypes";
import TypeProductsPage from "./TypeProductsPage";

// Static until an admin edit calls revalidatePath (src/actions/revalidate.ts).
export const revalidate = false;

function toSlug(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9áéíóúüñ-]/gi, "");
}

export async function generateStaticParams() {
  if (process.env.VERCEL_ENV === "preview") return [];

  const productTypes = await getProductTypeSlugsServer();
  return productTypes.map((type) => ({
    name: toSlug(type.name),
  }));
}

export default async function Page() {
  return <TypeProductsPage />;
}
