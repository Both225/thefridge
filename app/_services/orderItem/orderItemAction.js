"use server";

import { createClient } from "@/app/_lib/supabase/server";

export async function getOrderItems(orderedId) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: order, error } = await supabase
    .from("order_items")
    .select("id,product_id(name,image),quantity,total_price")
    .eq("order_id", Number(orderedId));

  if (error) throw error;

  return { order };
}

export async function createOrderItem({ orderId, items }) {
  const supabase = await createClient();

  const orderItem = items.map((item) => {
    const { id: product_id, quantity, price_after_discount } = item;

    const total_price = price_after_discount * quantity;

    return {
      order_id: orderId,
      product_id,
      quantity,
      total_price,
    };
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("order_items")
    .insert(orderItem)
    .select();

  if (error) throw error;
}
