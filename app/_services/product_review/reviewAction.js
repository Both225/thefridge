"use server";

import { createClient } from "@/app/_lib/supabase/server";

export async function getReviews(productId) {
  const supabase = await createClient();

  const { data: reviews, error } = await supabase
    .from("product_review")
    .select("rating,comment,user_id")
    .eq("product_id", Number(productId));

  if (error) throw error;

  return { reviews };
}

export async function getReview(productId) {
  const supabase = await createClient();

  const { data: review, error } = await supabase
    .from("product_review")
    .select("rating,comment,created_at,user_id")
    .eq("product_id", productId)
    .single();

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

export async function getComments(productId) {
  const supabase = await createClient();

  const { data: comments, error } = await supabase
    .from("product_review")
    .select("id,created_at,comment,user_id(name)")
    .eq("product_id", Number(productId))
    .order("created_at", { ascending: false });

  if (error) throw error;

  return { comments };
}
