import ProductCard from "./product-card";
import type { Product } from "@/types";

type ProductCarouselProps = {
  title: string;
  products: Product[];
  autoScroll?: boolean;
};

const ProductCarousel = ({ title, products, autoScroll = false }: ProductCarouselProps) => {
  if (products.length === 0) return null;

  const shouldScroll = autoScroll || products.length >= 6;
  const visibleProducts = shouldScroll ? [...products, ...products] : products;

  return (
    <section
      className="my-10 overflow-hidden rounded-3xl border bg-card p-5 shadow-sm sm:p-7"
      aria-labelledby={`${title}-heading`}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id={`${title}-heading`} className="text-2xl font-semibold tracking-tight">
            {title}
          </h2>
        </div>
        <span className="hidden text-xs text-muted-foreground sm:block">Swipe to explore</span>
      </div>
      <div className="mt-8 overflow-hidden">
        <div
          className={`flex w-max gap-7 ${
            shouldScroll
              ? "motion-safe:animate-[panora-scroll_32s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
              : ""
          }`}
        >
          {visibleProducts.map((product, index) => (
            <div className="w-[min(42vw,10rem)] shrink-0" key={`${product.slug}-${index}`}>
              <ProductCard product={product} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
