/* React or Next */
import { Suspense } from "react";
import { connection } from "next/server";

/* Shared components */
import ProductSection from "@/app/_components/product/ProductSection";
import Loading from "@/app/loading";

/* Data */
import { weightItem } from "@/app/_lib/mockData";

/* Service */
import { getProduct } from "@/app/_services/productService";

/* Page specific components */
import WeightSelector from "./_components/WeightSelector";
import CollapseContainer from "./_components/CollapseContainer";
import FloatingAddToCart from "./_components/FloatingAddToCart";
import ProductInfo from "./_components/ProductInfo";
import AddButton from "./_components/AddButton";

async function ProductDetail({ params }) {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <ProductInfo params={params} />
      </Suspense>

      <WeightSelector items={weightItem} />

      <CollapseContainer />

      <Suspense fallback={<Loading />}>
        <AddButton params={params} />
      </Suspense>

      <Suspense fallback={<Loading />}>
        <ProductSection title={"You may also like"} />
        <ProductSection title={"Special offer"} />
      </Suspense>
    </>
  );
}

export default ProductDetail;
