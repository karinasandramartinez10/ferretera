import { getSubcategorySlugsServer } from "../../../../actions/subcategories";
import SubcategoriesPage from "./SubcategoriesPage";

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

  const subcategories = await getSubcategorySlugsServer();
  return subcategories.map((sub) => ({
    name: toSlug(sub.name),
  }));
}

export default async function Page() {
  return <SubcategoriesPage />;
}
