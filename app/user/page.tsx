import { Metadata } from "next";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import ProfileForm from "./profile-form";

export const metadata: Metadata = {
  title: "My account",
};

const AccountPage = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect("/sign-in?callbackUrl=/user");

  return (
    <SessionProvider session={session}>
      <div className="mx-auto max-w-xl space-y-5 sm:py-6">
        <ProfileForm />
      </div>
    </SessionProvider>
  );
};

export default AccountPage;
