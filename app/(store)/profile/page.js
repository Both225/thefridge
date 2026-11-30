import Title from "@/app/_components/ui/Title";

import ProfileContainer from "./_components/ProfileContainer";
import EditSection from "./_components/EditSection";
import { createClient } from "@/app/_lib/supabase/server";
import { connection } from "next/server";

async function ProfilePage() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { id } = user;

  console.log(id);

  return (
    <>
      <div className="flex justify-between">
        <Title text={"Profile"} />
        <EditSection />
      </div>
      <ProfileContainer id={id} />
    </>
  );
}

export default ProfilePage;
