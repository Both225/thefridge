import { createClient } from "@/app/_lib/supabase/server";
import { redirect } from "next/navigation";

import CheckoutForm from "./_components/CheckoutForm";
import OrderSummary from "./_components/OrderSummary";
import { connection } from "next/server";
import { Suspense } from "react";
import Loading from "@/app/loading";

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
      <CheckoutForm />
      <OrderSummary user={user} />
    </>
  );
}
