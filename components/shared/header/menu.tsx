import ModeToggle, { MobileThemeToggle } from "./mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SessionProvider } from "next-auth/react";
import { LogOut, ShoppingCart, UserIcon } from "lucide-react";
import { SheetClose, SheetTitle } from "@/components/ui/sheet";
import MobileNavigation from "./mobile-navigation";
import UserButton from "./user-button";
import MobileUserLinksButton from "./mobile-user-links";
import { signOutUser } from "../../../lib/actions/user.actions";
import { auth } from "../../../auth";

const Menu = () => {
  return (
    <div className="flex justify-end gap-3">
      <nav className="hidden md:flex w-full max-w-xs gap-1">
        <div className="flex items-center space-x-2">
          <ModeToggle />
          <Button variant="ghost">
            <Link className={"flex-center gap-2"} href={"/cart"}>
              <ShoppingCart /> Cart
            </Link>
          </Button>
          <UserButton />
        </div>
      </nav>
      <MobileThemeToggle />
    </div>
  );
};

export async function MobileMenu() {
  const session = await auth();
  return (
    <MobileNavigation>
      <div className="w-full">
        <SheetTitle className="mb-4 flex items-center gap-3">
          {session?.user?.id && (
            <span
              aria-hidden="true"
              className="size-10 rounded-full bg-foreground text-accent flex items-center justify-center"
            >
              {session?.user?.name?.slice(0, 1).toUpperCase()}
            </span>
          )}
          Account
        </SheetTitle>
        <div className="flex justify-between w-full">
          <ModeToggle />
          <SheetClose
            nativeButton={false}
            render={<Link href="/cart" />}
            className="flex gap-2 items-center px-3"
          >
            <ShoppingCart className="size-4" /> Cart
          </SheetClose>
        </div>
        <SessionProvider session={session}>
          <MobileUserLinksButton />
        </SessionProvider>
      </div>

      {session?.user && (
        <form action={signOutUser} className="w-full">
          <Button
            className={" flex items-center justify-between w-full p-6"}
            type="submit"
            variant={"destructive"}
          >
            Sign Out <LogOut />
          </Button>
        </form>
      )}
      {!session?.user && (
        <SheetClose
          nativeButton={false}
          render={<Link href="/sign-in" />}
          className="flex-center w-full gap-2 rounded-full bg-primary p-4 text-primary-foreground"
        >
          <UserIcon className="size-4" /> Sign In
        </SheetClose>
      )}
    </MobileNavigation>
  );
}

export default Menu;
