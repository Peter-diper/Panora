import BrandMark from "./brand-mark";
import Link from "next/link";
import { APP_NAME } from "@/lib/const/index";
import Menu from "./menu";

const Header = () => {
  return (
    <header className="w-full border-b">
      <div className="wrapper flex-between">
        {/* logo section */}
        <div className="flex-start">
          <Link href="/" aria-label={APP_NAME} className="flex-start">
            <BrandMark />
            <span className="hidden lg:block font-bold text-2xl ml-3">
              {APP_NAME}
            </span>
          </Link>
        </div>

        {/* right side section */}
        <Menu />
      </div>
    </header>
  );
};

export default Header;
