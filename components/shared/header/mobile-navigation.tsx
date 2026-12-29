"use client";

import {
  startTransition,
  useOptimistic,
  useRef,
  useState,
  useEffect,
  type ReactNode,
} from "react";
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
const iconClass = (active: boolean) =>
  cn(
    "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out",
    active ? "scale-[1.15]" : "scale-90",
  );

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
    const dashboard = document.querySelector(".dashboard-layout");
    const handleScroll = () =>
      setIsScrolled(window.scrollY > 24 || (dashboard?.scrollTop ?? 0) > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    dashboard?.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      dashboard?.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  if (pathname === "/sign-in" || pathname === "/sign-up") return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <nav
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-x-5 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-40 mx-auto flex h-[68px] max-w-md origin-bottom items-center overflow-hidden rounded-full px-5 md:hidden",
          "bg-storefront text-storefront-ink shadow-[0_4px_14px_#0002] ring-1 ring-inset ring-black/10 dark:ring-white/10",
          "supports-backdrop-filter:bg-storefront/90 supports-backdrop-filter:backdrop-blur-md",
          "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out",
          isScrolled && "scale-[0.91]",
        )}
      >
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
                className={iconClass(active === index)}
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
              className={iconClass(active === links.length)}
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
