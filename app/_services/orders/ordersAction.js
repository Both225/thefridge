"use server";

import { createClient } from "@/app/_lib/supabase/server";

export async function getOrders(selectedDate) {
  const supabase = await createClient();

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

export async function getOrder(orderedId) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: order, error } = await supabase
    .from("orders")
    .select("total_price")
    .eq("id", orderedId)
    .single();

  if (error) throw error;

  return { order };
}

export async function createOrder({
  name,
  phone_number,
  delivery_instruction,
  address,
  total_price,
  user_id,
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("orders")
    .insert([
      {
        name,
        phone_number,
        delivery_instruction,
        address,
        total_price,
        user_id,
      },
    ])
    .select("id")
    .single();

  if (error) throw error;

  const orderId = data.id;

  return { orderId };
}
