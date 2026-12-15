/* React or Next */
import { Suspense } from "react";
import { connection } from "next/server";

/* Shared components */
import ProductSection from "@/app/_components/product/ProductSection";
import Loading from "@/app/loading";

/* Page specific components */
import CollapseContainer from "./_components/CollapseContainer";
import ProductInfo from "./_components/productDetail/ProductInfo";
import AddButton from "./_components/AddButton";

async function ProductDetail({ params }) {
  return (
    <Suspense>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

export default ProductDetail;

async function ProductDetailContent({ params }) {
  await connection();

  return (
    <>
      <Suspense fallback={<Loading />}>
        <ProductInfo params={params} />
      </Suspense>

      <Suspense fallback={<Loading />}>
        <AddButton params={params} />
      </Suspense>

      <CollapseContainer params={params} />

      <Suspense fallback={<Loading />}>
        <ProductSection title={"You may also like"} />
        <ProductSection title={"Special offer"} />
      </Suspense>
    </>
  );
}
