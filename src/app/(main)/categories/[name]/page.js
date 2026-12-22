import { getCategoriesServer } from "../../../../actions/categories";
import CategoryProductsPage from "./CategoryProductsPage";

// Static until an admin edit calls revalidatePath (src/actions/revalidate.ts).
export const revalidate = false;

export async function generateStaticParams() {
  if (process.env.VERCEL_ENV === "preview") return [];

  const categories = await getCategoriesServer();
  return categories.map((cat) => ({
    name: cat.path,
  }));
}

export default async function Page() {
  return <CategoryProductsPage />;
}
