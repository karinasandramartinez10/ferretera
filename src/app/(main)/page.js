import { getBrandsServer } from "../../actions/brand";
import { fetchGroupedProductsServer } from "../../actions/product";
import { revalidateTimes } from "../../constants/revalidation";
import { MainPage } from "./MainPage";

export const revalidate = revalidateTimes.DEFAULT;

export default async function Page() {
  const brands = await getBrandsServer();
  const groupedProducts = await fetchGroupedProductsServer();

  return <MainPage brands={brands} products={groupedProducts} />;
}
