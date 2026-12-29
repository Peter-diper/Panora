import { ThemeToggle } from "./mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import UserButton from "./user-button";

const Menu = () => {
  return (
    <div className="flex items-center justify-end gap-2">
      <ThemeToggle />
      <nav className="hidden md:flex w-full max-w-xs gap-1">
        <div className="flex items-center space-x-2">
          <Button variant="ghost">
            <Link className={"flex-center gap-2"} href={"/cart"}>
              <ShoppingCart /> Cart
            </Link>
          </Button>
          <UserButton />
        </div>
      </nav>
    </div>
  );
};

export default Menu;
