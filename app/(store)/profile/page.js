import Title from "@/app/_components/ui/Title";

import ProfileContainer from "./_components/ProfileContainer";
import EditSection from "./_components/EditSection";
import { createClient } from "@/app/_lib/supabase/server";
import { connection } from "next/server";
import { getProfile } from "@/app/_services/profile/profileAction";
import { Suspense } from "react";
import { redirect } from "next/navigation";

async function ProfilePage() {
  return (
    <Suspense>
      <ProfileContent />
    </Suspense>
  );
}

export default ProfilePage;

async function ProfileContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { id } = user;

  const { profile } = await getProfile(id);

  return (
    <>
      <div className="flex justify-between">
        <Title text={"Profile"} />
        <EditSection profile={profile} id={id} />
      </div>
      <ProfileContainer profile={profile} />
    </>
  );
}
