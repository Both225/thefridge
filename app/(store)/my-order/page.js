import { Suspense } from "react";

import dayjs from "dayjs";
import { getOrders } from "@/app/_services/orders/ordersAction";
import Loading from "@/app/loading";

import Title from "@/app/_components/ui/Title";
import OrderedContainer from "./_components/OrderedContainer";
import { connection } from "next/server";

async function MyOrderPage() {
  return (
    <Suspense fallback={<Loading />}>
      <MyOrderContent />
    </Suspense>
  );
}

export default MyOrderPage;

async function MyOrderContent() {
  await connection();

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
