import { Suspense } from "react";
import { createClient } from "@/app/_lib/supabase/server";
import { redirect } from "next/navigation";

import Title from "@/app/_components/ui/Title";
import Loading from "@/app/loading";
import OrderedContainer from "./_components/OrderedContainer";

async function MyOrderPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      <Title text={"My ordered"} />
      <Suspense fallback={<Loading />}>
        <OrderedContainer />
      </Suspense>
    </>
  );
}

export default MyOrderPage;
