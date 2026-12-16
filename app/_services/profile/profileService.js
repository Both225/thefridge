import { createClient } from "@/app/_lib/supabase/client";

export async function updateProfile({ userId, newProfile }) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("profiles")
    .update(newProfile)
    .eq("id", userId)
    .select();

  if (error) throw error;
}
