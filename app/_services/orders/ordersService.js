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

export async function getOrders(selectedDate) {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { orders: [] };

  const start = new Date(`${selectedDate}T00:00:00`);
  const end = new Date(start);

  end.setDate(end.getDate() + 1);

  const { data: orders, error } = await supabase
    .from("orders")
    .select("id,created_at")
    .eq("user_id", user.id)
    .gte("created_at", start.toISOString())
    .lt("created_at", end.toISOString())
    .order("created_at", { ascending: false });

  if (error) throw error;

  return { orders };
}
