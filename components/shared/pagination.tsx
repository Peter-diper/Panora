"use client";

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

  const currentPage = Number(page);

  const handleClick = (btnType: "next" | "prev") => {
    const pageValue = btnType === "next" ? currentPage + 1 : currentPage - 1;

    const newUrl = formUrlQuery({
      params: searchParams.toString(),
      key: urlParamName || "page",
      value: pageValue.toString(),
    });

    router.push(newUrl);
  };

  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      className="flex items-center justify-center gap-3"
    >
      <Button
        size="icon"
        variant="outline"
        className="size-11 rounded-xl"
        disabled={currentPage <= 1}
        onClick={() => handleClick("prev")}
        aria-label="Previous page"
      >
        <ChevronLeft className="size-5" />
      </Button>
      <span
        aria-current="page"
        className="grid size-11 place-items-center rounded-xl bg-primary/10 font-semibold tabular-nums text-primary"
      >
        {currentPage}
      </span>
      <Button
        size="icon"
        variant="outline"
        className="size-11 rounded-xl"
        disabled={currentPage >= totalPages}
        onClick={() => handleClick("next")}
        aria-label="Next page"
      >
        <ChevronRight className="size-5" />
      </Button>
    </nav>
  );
};

export default Pagination;
