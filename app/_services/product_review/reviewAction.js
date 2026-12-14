"use server";

import { createClient } from "@/app/_lib/supabase/server";

export async function getReview(productId) {
  const supabase = await createClient();

  const { data: review, error } = await supabase
    .from("product_review")
    .select("rating,comment")
    .eq("product_id", productId)
    .maybeSingle();

  if (error) throw error;

  return { review };
}

export async function createReview(review) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("product_review")
    .insert(review)
    .select();

  if (error) throw error;
}
