import { Suspense } from "react";

import Title from "@/app/_components/ui/Title";
import Loading from "@/app/loading";

import ProductList from "./_components/ProductList";
import OrderedSummary from "./_components/OrderedSummary";
import { connection } from "next/server";

async function OrderedDetailPage({ params }) {
  return (
    <Suspense fallback={<Loading />}>
      <OrderedDetailContent params={params} />
    </Suspense>
  );
}

export default OrderedDetailPage;

async function OrderedDetailContent({ params }) {
  await connection();

  return (
    <>
      <Title text={"Ordered detail"} />
      <Suspense fallback={<Loading />}>
        <ProductList params={params} />
      </Suspense>
      <OrderedSummary params={params} />
    </>
  );
}
