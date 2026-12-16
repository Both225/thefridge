import Link from "next/link";
import IconButton from "../ui/IconButton";
import Logo from "../ui/Logo";
import MenuMobile from "../ui/MenuMobile";
import HeaderSearch from "../ui/HeaderSearch";
import Image from "next/image";

import { getProfile } from "@/app/_services/profile/profileAction";
import { createClient } from "@/app/_lib/supabase/server";
import { connection } from "next/server";
import { Suspense } from "react";

async function Header() {
  await connection();

  return (
    <div className="bg-primary w-full flex justify-between items-center p-4 sm:px-[3.2rem] text-white">
      <MenuMobile />
      <Logo />
      <div className="space-x-2 flex gap-4 items-center">
        <Link href={"/cart"}>
          <IconButton
            iconName="cart"
            variant="outline"
            className="border-none text-white"
          />
        </Link>
        <HeaderSearch />
        <Suspense>
          <ProfileImage />
        </Suspense>
      </div>
    </div>
  );
}

export default Header;

async function ProfileImage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const userId = user.id;

  const { profile } = await getProfile(userId);

  const { avatar_url: image } = profile;

  if (!image) return null;

  return (
    <div className="relative w-14 h-14 overflow-hidden rounded-full">
      <Image
        src={image}
        alt="Profile picture"
        fill
        className="rounded-full object-cover"
        sizes="96px"
      />
    </div>
  );
}
