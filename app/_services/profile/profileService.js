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

export async function getProfile(userId) {
  const supabase = createClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("name, phone_number")
    .eq("id", userId)
    .single();

  if (error) throw error;

  return { profile };
}
