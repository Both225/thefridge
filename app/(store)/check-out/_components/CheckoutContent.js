import { createClient } from "@/app/_lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import CheckoutClient from "./CheckoutClient";

async function CheckoutContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return <CheckoutClient user={user} />;
}

export default CheckoutContent;
