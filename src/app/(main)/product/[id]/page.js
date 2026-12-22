import { Typography } from "@mui/material";
import { getProductById, getPopularProductIdsServer } from "../../../../actions/product";
import ProductPage from "./ProductPage";

// Static until an admin edit calls revalidatePath (src/actions/revalidate.ts).
export const revalidate = false;

export async function generateStaticParams() {
  if (process.env.VERCEL_ENV === "preview") return [];

  const ids = await getPopularProductIdsServer();
  return ids.map((id) => ({
    id: String(id),
  }));
}

export default async function Page({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return <Typography>No se encontró el producto</Typography>;
  }

  return <ProductPage key={id} product={product} />;
}
