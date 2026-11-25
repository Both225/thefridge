import { createClient } from "@/app/_lib/supabase/server";

export async function getOrderItems(orderedId) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: order, error } = await supabase
    .from("order_items")
    .select("id,product_id(name,image),quantity,subtotal")
    .eq("order_id", orderedId);

  if (error) throw error;

  return { order };
}
