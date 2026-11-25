import { Suspense } from "react";

import Title from "@/app/_components/ui/Title";
import Loading from "@/app/loading";

import ProductList from "./_components/ProductList";
import OrderedSummary from "./_components/OrderedSummary";

async function OrderedDetailPage({ params }) {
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

export default OrderedDetailPage;
