import { createClient } from "@/app/_lib/supabase/client";

export async function signup({
  email,
  password,
  fullName,
  phoneNumber,
  address,
}) {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone_number: phoneNumber,
        address: address,
      },
    },
  });

  if (error) throw error;

  return data;
}
