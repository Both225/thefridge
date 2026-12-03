import { createClient } from "@/app/_lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import Title from "@/app/_components/ui/Title";

import CheckoutForm from "./_components/CheckoutForm";
import OrderSummary from "./_components/OrderSummary";
import LocationContainer from "./_components/_location/LocationContainer";
import Loading from "@/app/loading";
import ButtonPlaceOrder from "./_components/ButtonPlaceOrder";

async function CheckOutPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CheckoutContent />
    </Suspense>
  );
}

export default CheckOutPage;

async function CheckoutContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return (
    <>
      <Title text={"Your order"} />
      <CheckoutForm id={"checkout-form"} />
      <Title text={"Delivery location"} />
      <LocationContainer />
      <OrderSummary user={user} form={"checkout-form"} />
      <ButtonPlaceOrder text={"Place order"} form={"checkout-form"} />
    </>
  );
}
