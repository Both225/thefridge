import { createClient } from "@/app/_lib/supabase/client";

export async function createOrderItem(items) {
  const supabase = createClient();

  const { error } = await supabase.from("order_items").insert(items);

  if (error) throw error;
}
