import "@/assets/styles/globals.css";
import { APP_NAME } from "../../lib/const";
import MainNav from "./main-nav";
import BrandMark from "@/components/shared/header/brand-mark";
import Menu from "../../components/shared/header/menu";
import { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Home",
};

export default function UserLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="flex-col max-md:pb-[calc(6rem+env(safe-area-inset-bottom))]">
        <div className="border-b container mx-auto">
          <div className="flex items-center h-16 px-4">
            <Link href="/" aria-label={APP_NAME}>
              <BrandMark />
            </Link>
            <MainNav className="mx-6 " />
            {/* main nav */}

            <div className="ml-auto items-center flex space-x-4">
              {" "}
              <Menu />
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 p-8 pt-6 container mx-auto">
          {" "}
          {children}
        </div>
      </div>
    </>
  );
}
