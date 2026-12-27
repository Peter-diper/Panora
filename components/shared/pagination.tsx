"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "../ui/button";
import { formUrlQuery } from "../../lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  page: number | string;
  totalPages: number;
  urlParamName?: string;
};

const Pagination = ({ page, totalPages, urlParamName }: PaginationProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isScrolled, setIsScrolled] = useState(false);

  const currentPage = Number(page);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (btnType: "next" | "prev") => {
    const pageValue = btnType === "next" ? currentPage + 1 : currentPage - 1;

    const newUrl = formUrlQuery({
      params: searchParams.toString(),
      key: urlParamName || "page",
      value: pageValue.toString(),
    });

    router.push(newUrl);
  };

  const sideButtonClass = `
    flex items-center justify-center
    rounded-xl border border-white/30
    bg-background/60 text-foreground
    shadow-lg shadow-black/5
    backdrop-blur-2xl
    transition-all duration-300
    ease-[cubic-bezier(0.22,1,0.36,1)]
    hover:scale-105 hover:border-primary/40
    hover:bg-primary/10
    disabled:pointer-events-none disabled:opacity-30
  `;

  return (
    <div
      className={`
        fixed bottom-6 left-1/2 z-50
        flex -translate-x-1/2 items-center
        transition-all duration-300
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isScrolled ? "gap-2" : "gap-4"}
      `}
    >
      {/* Previous */}
      <Button
        size="icon"
        variant="ghost"
        className={`
          ${sideButtonClass}
          ${isScrolled ? "size-9" : "size-12"}
        `}
        disabled={currentPage <= 1}
        onClick={() => handleClick("prev")}
        aria-label="Previous page"
      >
        <ChevronLeft
          className={`
            transition-all duration-300
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${isScrolled ? "size-4" : "size-5"}
          `}
        />
      </Button>

      {/* Current Page */}
      <div
        aria-current="page"
        className={`
          flex items-center justify-center
          rounded-xl border border-primary/30
          bg-primary/15 font-bold text-primary
          shadow-lg shadow-primary/10
          backdrop-blur-2xl
          transition-all duration-300
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${isScrolled ? "size-10 text-sm" : "size-14 text-lg"}
        `}
      >
        {currentPage}
      </div>

      {/* Next */}
      <Button
        size="icon"
        variant="ghost"
        className={`
          ${sideButtonClass}
          ${isScrolled ? "size-9" : "size-12"}
        `}
        disabled={currentPage >= totalPages}
        onClick={() => handleClick("next")}
        aria-label="Next page"
      >
        <ChevronRight
          className={`
            transition-all duration-300
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${isScrolled ? "size-4" : "size-5"}
          `}
        />
      </Button>
    </div>
  );
};

export default Pagination;
