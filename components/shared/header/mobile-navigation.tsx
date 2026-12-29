"use client";

import {
  startTransition,
  useOptimistic,
  useRef,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Package, ShoppingCart, UserRound } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/", icon: House },
  { label: "Cart", href: "/cart", icon: ShoppingCart },
  { label: "Orders", href: "/user/orders", icon: Package },
];

function activeTab(pathname: string) {
  if (pathname.startsWith("/admin/") || pathname === "/user/profile") return 3;
  if (pathname === "/user/orders" || pathname.startsWith("/order/")) return 2;
  if (
    ["/cart", "/shipping-address", "/payment-method", "/place-order"].includes(
      pathname,
    )
  )
    return 1;
  return 0;
}

const itemClass =
  "relative flex h-14 flex-col items-center justify-center gap-1 rounded-full text-[11px] font-medium leading-none transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-foreground active:scale-95";

const activeColor = "text-[#75491e] dark:text-[#f7dfb9]";

export default function MobileNavigation({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const account = useRef<HTMLButtonElement>(null);
  const [selected, select] = useOptimistic(activeTab(pathname));
  const active = open ? links.length : selected;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname === "/sign-in" || pathname === "/sign-up") return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <nav
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-x-3 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-md items-center overflow-hidden rounded-full bg-[#fffaf2] pl-2 pr-4 text-[#504b45] shadow-[0_6px_18px_#0002,0_2px_3px_#0001] ring-1 ring-inset ring-black/10 dark:bg-[#292829] dark:text-[#dedbd8] dark:shadow-[0_6px_18px_#0003,0_2px_3px_#0002] dark:ring-white/10 md:hidden motion-safe:transition-[height,transform] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,0.61,0.36,1)]",
          isScrolled ? "h-[52px] scale-[0.94]" : "h-[68px]",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "grid shrink-0 place-items-center rounded-full bg-white shadow-sm dark:bg-white/5 dark:shadow-md motion-safe:transition-[width,height] motion-safe:duration-300",
            isScrolled ? "size-10" : "size-12",
          )}
        >
          <Image
            src="/images/logo.png"
            width={isScrolled ? 30 : 36}
            height={isScrolled ? 30 : 36}
            alt=""
            className="dark:grayscale dark:sepia-50 dark:brightness-125"
          />
        </span>
        <div className="relative grid flex-1 grid-cols-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 80 58"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 h-[58px] w-1/4 overflow-visible text-[#a06e3a] dark:text-[#f7dfb9] motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(0.22,0.61,0.36,1)]"
            style={{ transform: `translateX(${active * 100}%)` }}
          >
            <path
              d="M-400 57 H-13 C 21 57 -4 1 40 1 S 59 57 93 57 H480"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {links.map(({ label, href, icon: Icon }, index) => (
            <Link
              key={href}
              href={href}
              onNavigate={() => startTransition(() => select(index))}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(itemClass, active === index && activeColor)}
            >
              <Icon
                aria-hidden="true"
                size={20}
                strokeWidth={active === index ? 2.4 : 1.7}
              />
              {label}
            </Link>
          ))}
          <SheetTrigger
            ref={account}
            className={cn(itemClass, active === links.length && activeColor)}
          >
            <UserRound
              aria-hidden="true"
              size={20}
              strokeWidth={active === links.length ? 2.4 : 1.7}
            />
            Account
          </SheetTrigger>
        </div>
      </nav>
      <SheetContent
        finalFocus={account}
        className="items-start justify-between gap-3 overflow-y-auto p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
      >
        {children}
      </SheetContent>
    </Sheet>
  );
}
