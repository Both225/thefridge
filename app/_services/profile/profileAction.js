import { createClient } from "@/app/_lib/supabase/server";

export async function getProfile(id) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("name,phone_number,address")
    .eq("id", id)
    .single();

  if (error) throw error;

  return { profile };
}
