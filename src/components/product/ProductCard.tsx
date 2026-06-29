import Image from "next/image";
import Link from "next/link";
import type { ShopifyProduct } from "@/types/shopify";

interface ProductCardProps {
  product: ShopifyProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const price = product.priceRange.minVariantPrice;

  return (
    <Link
      href={`/product/${product.handle}`}
      className="group flex flex-col gap-3"
    >
      {/* Image — rounded with border */}
      <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-black bg-gray-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-y-0.5">
        {product.featuredImage && (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          />
        )}
        {!product.availableForSale && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <span className="rounded-full border-2 border-black bg-white px-4 py-1 text-xs font-black uppercase">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex items-start justify-between px-1">
        <div>
          <h3 className="font-bold text-gray-800 leading-tight">
            {product.title}
          </h3>
          <p className="text-xs font-semibold text-gray-500 mt-0.5">
            {product.tags?.[0] ?? "Apparel"}
          </p>
        </div>
        <span className="text-lg font-black text-pink-500 shrink-0">
          ${parseFloat(price.amount).toFixed(2)}
        </span>
      </div>
    </Link>
  );
}
