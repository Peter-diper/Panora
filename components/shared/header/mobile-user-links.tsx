"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SheetClose } from "@/components/ui/sheet";
import { Dot } from "lucide-react";
import { useSession } from "next-auth/react";

const LINKS = [
  { title: "User Profile", href: "/user/profile" },
  { title: "Order History", href: "/user/orders" },
];

const MobileUserLinksButton = () => {
  const pathname = usePathname();
  const { data } = useSession();
  const links =
    data?.user?.role === "admin"
      ? [...LINKS, { title: "Admin", href: "/admin/overview" }]
      : LINKS;

  return (
    <div className="w-full flex mt-6 flex-col gap-2">
      {links.map((item) => (
        <SheetClose
          key={item.href}
          nativeButton={false}
          render={<Link href={item.href} />}
          className="flex h-12 items-center justify-between rounded-full bg-primary px-6 font-medium text-primary-foreground"
        >
          {item.title}
          {pathname === item.href && <Dot className="scale-200" />}
        </SheetClose>
      ))}
    </div>
  );
};

export default MobileUserLinksButton;
