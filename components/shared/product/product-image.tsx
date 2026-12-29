"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const ProductImages = ({ images, name }: { images: string[]; name: string }) => {
  const [current, setCurrent] = useState(0);
  const selected = Math.min(current, images.length - 1);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border bg-white">
        {images[selected] ? (
          <Image
            src={images[selected]}
            alt={images.length > 1 ? `${name}, view ${selected + 1}` : name}
            fill
            sizes="(min-width: 1200px) 590px, (min-width: 768px) 52vw, 100vw"
            className="object-contain"
          />
        ) : (
          <p className="grid h-full place-items-center text-sm text-stone-600">
            No product photo available
          </p>
        )}
        {images.length > 1 && (
          <span className="absolute right-4 bottom-4 rounded-full bg-stone-900 px-3 py-1 text-xs font-medium tabular-nums text-white">
            {selected + 1} / {images.length}
          </span>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex flex-wrap justify-start gap-3 max-sm:justify-center">
          {images.map((image, index) => (
            <button
              type="button"
              onClick={() => setCurrent(index)}
              key={`${image}-${index}`}
              aria-label={`Show product photo ${index + 1}`}
              aria-pressed={selected === index}
              className={cn(
                "size-16 cursor-pointer overflow-hidden rounded-2xl border-2 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:size-20",
                selected === index ? "border-amber-500" : "border-border hover:border-amber-500/60",
              )}
            >
              <Image src={image} alt="" width={100} height={100} className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImages;
