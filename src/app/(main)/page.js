import { getBrandsServer } from "../../actions/brand";
import { fetchGroupedProductsServer } from "../../actions/product";
import { MainPage } from "./MainPage";

// Static until an admin edit calls revalidatePath (src/actions/revalidate.ts).
export const revalidate = false;

export default async function Page() {
  const brands = await getBrandsServer();
  const groupedProducts = await fetchGroupedProductsServer();

  return <MainPage brands={brands} products={groupedProducts} />;
}
