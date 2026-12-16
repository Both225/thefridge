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

export async function uploadAvatar(file, userId) {
  const supabase = createClient();

  const fileExt = file.name.split(".").pop();

  const filePath = `${userId}/avatars.${fileExt}`;

  const { data, error } = await supabase.storage
    .from("avatars")
    .upload(filePath, file, {
      upsert: true,
      contentType: file.type,
    });

  if (error) {
    throw new Error(error.message);
  }

  return data.path;
}

export async function updateAvatar(file, userId) {
  const supabase = createClient();

  const filePath = await uploadAvatar(file, userId);

  const { error } = await supabase
    .from("profiles")
    .update({
      avatar_url: filePath,
    })
    .eq("id", userId);

  if (error) {
    throw new Error(error.message);
  }
}
