import { createClient } from "@/app/_lib/supabase/server";
import { redirect } from "next/navigation";
import { getOrders } from "@/app/_services/orders/ordersAction";
import { connection } from "next/server";

import CheckoutForm from "./_components/CheckoutForm";
import OrderSummary from "./_components/OrderSummary";

async function CheckOutPage() {
  const supabase = await createClient();
  await connection();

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

export default CheckOutPage;
