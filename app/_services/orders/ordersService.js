import { createClient } from "../../_lib/supabase/client";

export async function createOrder(order) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("orders")
    .insert(order)
    .select("id")
    .single();

  if (error) throw error;

  return data;
}
