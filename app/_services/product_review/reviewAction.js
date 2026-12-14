"use server";

import { createClient } from "@/app/_lib/supabase/server";

export async function getReview(productId) {
  const supabase = await createClient();

  const { data: reviews, error } = await supabase
    .from("product_review")
    .select("rating,comment")
    .eq("product_id", Number(productId));

  if (error) throw error;

  return { reviews };
}

export async function createReview(review) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("product_review")
    .insert(review)
    .select();

  if (error) throw error;
}

export async function getRate(productId) {
  const supabase = await createClient();

  const { data: rate, error } = await supabase
    .from("product_review")
    .select("rating")
    .eq("product_id", productId);

  if (error) throw error;

  return { rate };
}
