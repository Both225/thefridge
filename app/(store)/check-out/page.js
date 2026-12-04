import { Suspense } from "react";

import Loading from "@/app/loading";

import CheckoutContent from "./_components/CheckoutContent";

async function CheckOutPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CheckoutContent />
    </Suspense>
  );
}

export default CheckOutPage;
