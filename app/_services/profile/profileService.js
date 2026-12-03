import { createClient } from "@/app/_lib/supabase/client";

export async function getProfile() {
  const supabase = createClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("name,phone_number")
    .single();

  if (error) throw error;

  return { profile };
}
