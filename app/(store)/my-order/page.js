import dayjs from "dayjs";

import Title from "@/app/_components/ui/Title";
import OrderedContainer from "./_components/OrderedContainer";
import { getOrders } from "@/app/_services/orders/ordersAction";
import { Suspense } from "react";
import Loading from "@/app/loading";

async function MyOrderPage() {
  const today = dayjs().format("YYYY-MM-DD");

  const { orders } = await getOrders(today);

  return (
    <>
      <Title text={"My ordered"} />

      <Suspense fallback={<Loading />}>
        <OrderedContainer initialOrders={orders} />
      </Suspense>
    </>
  );
}

export default MyOrderPage;
