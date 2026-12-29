import { Product } from "../../../types";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import ProductPrice from "./product-price";

const ProductCard = ({ product, compact = false }: { product: Product; compact?: boolean }) => {
  return (
    <Card className="w-full gap-0 bg-storefront p-0 text-storefront-ink md:max-w-sm">
      <CardHeader className="grid items-center justify-center bg-white p-0">
        <Link href={`/product/${product.slug}`}>
          <div className="overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              height={compact ? 120 : 300}
              width={compact ? 160 : 300}
              priority
              className={`object-cover transition-all duration-150 md:hover:scale-105 ${compact ? "aspect-[4/3]" : ""}`}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className={compact ? "grid gap-1.5 p-2" : "grid gap-4 p-4"}>
        <div className={compact ? "truncate text-[10px]" : "text-xs"}>{product.brand}</div>
        <Link href={`/product/${product.slug}`}>
          <h2 className={compact ? "line-clamp-2 text-xs font-bold" : "text-sm font-bold"}>{product.name}</h2>
        </Link>

        <div className="flex-between gap-4">
          <p>{product.rating} </p>
          {product.stock > 0 ? (
            <ProductPrice value={Number(product.price)} />
          ) : (
            <p className="text-destructive">Out Of Stock</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
