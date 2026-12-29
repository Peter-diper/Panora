import Image from "next/image";

export default function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 dark:bg-[#343334] dark:shadow-md"
    >
      <Image
        src="/images/logo.png"
        width={36}
        height={36}
        alt=""
        loading="eager"
        className="dark:grayscale dark:sepia-50 dark:brightness-125"
      />
    </span>
  );
}
