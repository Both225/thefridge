import { createClient } from "@/app/_lib/supabase/client";

export async function updateReview(productId, userId, review) {
  const supabase = createClient();

  const { rate, comment } = review;

  const { data, error } = await supabase
    .from("product_review")
    .update({ rating: rate, comment })
    .eq("product_id", productId)
    .eq("user_id", userId);

  if (error) throw error;
}
