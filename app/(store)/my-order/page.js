import { Suspense } from "react";

import Title from "@/app/_components/ui/Title";
import Loading from "@/app/loading";
import OrderedContainer from "./_components/OrderedContainer";

function MyOrderPage() {
  return (
    <>
      <Title text={"My ordered"} />
      <Suspense fallback={<Loading />}>
        <OrderedContainer />
      </Suspense>
    </>
  );
}

export default MyOrderPage;
