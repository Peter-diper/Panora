import { Metadata } from "next";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ChevronRight, LayoutDashboard, LogOut, Package } from "lucide-react";
import { SessionProvider } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { AppearanceMenu } from "@/components/shared/header/mode-toggle";
import { signOutUser } from "@/lib/actions/user.actions";
import ProfileForm from "./profile-form";

export const metadata: Metadata = {
  title: "My account",
};

const AccountPage = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect("/sign-in?callbackUrl=/user");

  return (
    <main className="mx-auto max-w-xl space-y-5 sm:py-6">
      <SessionProvider session={session}>
        <ProfileForm />
      </SessionProvider>
      <div className="divide-y overflow-hidden rounded-3xl border bg-card text-sm font-medium">
        <Link
          href="/user/orders"
          className="flex items-center gap-3 px-5 py-4 hover:bg-muted sm:px-7"
        >
          <Package aria-hidden="true" size={19} />
          Order History
          <ChevronRight
            aria-hidden="true"
            className="ml-auto size-4 text-muted-foreground"
          />
        </Link>
        {session.user.role === "admin" && (
          <Link
            href="/admin/overview"
            className="flex items-center gap-3 px-5 py-4 hover:bg-muted sm:px-7"
          >
            <LayoutDashboard aria-hidden="true" size={19} />
            Admin
            <ChevronRight
              aria-hidden="true"
              className="ml-auto size-4 text-muted-foreground"
            />
          </Link>
        )}
        <AppearanceMenu />
      </div>
      <form action={signOutUser}>
        <Button
          type="submit"
          variant="destructive"
          className="h-12 w-full gap-2 font-semibold"
        >
          <LogOut aria-hidden="true" /> Sign Out
        </Button>
      </form>
    </main>
  );
};

export default AccountPage;
