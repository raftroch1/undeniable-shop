import type { Metadata } from "next";
import type { ShopifyProduct } from "@/types/shopify";

export function productMetadata(
  product: ShopifyProduct,
): Metadata {
  return {
    title: product.seo?.title || `${product.title} — UNDENIABLE`,
    description: product.seo?.description || product.description,
    openGraph: product.featuredImage?.url
      ? {
          images: [
            {
              url: product.featuredImage.url,
              alt: product.featuredImage.altText ?? product.title,
            },
          ],
        }
      : undefined,
  };
}
