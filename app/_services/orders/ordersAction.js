import { createClient } from "@/app/_lib/supabase/server";

export async function getOrders() {
  const supabase = await createClient();

  const { data: orders, error } = await supabase.from("orders").select("*");

  if (error) throw error;

  return orders;
}
