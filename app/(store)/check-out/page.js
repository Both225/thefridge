import { createClient } from "@/app/_lib/supabase/server";
import { redirect } from "next/navigation";

import CheckoutForm from "./_components/CheckoutForm";
import OrderSummary from "./_components/OrderSummary";
import { getOrders } from "@/app/_services/orders/ordersAction";

async function CheckOutPage() {
  const supabase = await createClient();

  const orders = await getOrders();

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
      <OrderSummary user={user} orders={orders} />
    </>
  );
}

export default CheckOutPage;
