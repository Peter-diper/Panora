import ProductComments from "@/components/shared/product/product-comments";
import ProductCarousel from "@/components/shared/product/product-carousel";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getLatestProducts, getProductBySlug } from "@/lib/actions/product.actions";
import ProductPrice from "@/components/shared/product/product-price";
import ProductImages from "@/components/shared/product/product-image";
import ProductRating from "@/components/shared/product/product-rating";

import { notFound } from "next/navigation";
import AddToCart from "../../../../components/shared/product/add-to-cart";
import { getMyCart } from "../../../../lib/actions/cart.actions";

const ProductDetailPage = async (props: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await props.params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const cart = await getMyCart();
  const previewProducts = await getLatestProducts();
  const otherProducts = previewProducts.filter((item) => item.slug !== product.slug);
  const featuredPreview = otherProducts.filter((item) => item.isFeatured);
  // Temporary UI data. Later, keep a maximum 10-item recently-viewed array per user;
  // when it is full, remove the oldest item and add the newly viewed product.
  const recentlyViewedPreview = [...otherProducts].reverse();

  return (
    <section className="mx-auto max-w-6xl py-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-foreground">
          {product.category}
        </span>
      </nav>

      <div className="grid items-start gap-8 md:grid-cols-[1.15fr_1fr] lg:gap-12">
        <ProductImages images={product.images} name={product.name} />

        <div className="min-w-0 py-2 md:py-0">
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {product.name}
          </h1>
          <div className="mt-3">
            <ProductRating rating={Number(product.rating)} count={product.numReviews} />
          </div>

          <div
            className={cn(
              "mt-7",
              product.stock > 0 && "max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between gap-4",
                product.stock > 0 && "max-sm:flex-col max-sm:items-start max-sm:gap-1.5",
              )}
            >
              <ProductPrice value={Number(product.price)} />
              {product.stock > 0 ? (
                <Badge variant="outline">In Stock</Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>

            {product.stock > 0 && (
              <div className={cn("mt-5", product.stock > 0 && "max-sm:mt-0 max-sm:shrink-0")}>
                <AddToCart
                  key={product.id}
                  items={{
                    productId: product.id,
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    qty: 1,
                    image: product.images![0],
                  }}
                  cart={cart}
                  stock={product.stock}
                  className="h-11 rounded-full max-sm:w-auto max-sm:px-3"
                />
              </div>
            )}

            <div className="mt-8 hidden space-y-3 border-t pt-6 md:block" aria-labelledby="product-description">
              <h2 id="product-description" className="text-xl font-semibold tracking-tight">
                Description
              </h2>
              <p className="max-w-3xl text-base leading-7 text-foreground/90">
                {product.description}
              </p>
            </div>
          </div>

        </div>
      </div>
      <div className="mt-10 space-y-3 border-t pt-8 md:hidden" aria-labelledby="mobile-product-description">
        <h2 id="mobile-product-description" className="text-xl font-semibold tracking-tight">
          Description
        </h2>
        <p className="text-base leading-7 text-foreground/90">{product.description}</p>
      </div>
      <ProductComments key={product.id} />
      {/* Temporary featured-products UI; this will later use the product's featured data source. */}
      <ProductCarousel
        title="Featured Products"
        products={(featuredPreview.length > 0 ? featuredPreview : otherProducts).slice(0, 6)}
      />
      {/* Temporary UI data. Recently viewed products will later come from the user's viewing history. */}
      <ProductCarousel
        title="Recently Viewed"
        products={recentlyViewedPreview.slice(0, 6)}
        autoScroll
      />
    </section>
  );
};

export default ProductDetailPage;
