import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProduct, getAllProductHandles } from "@/lib/shopify";
import { AddToCartButton } from "@/components/product/AddToCartButton";

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const handles = await getAllProductHandles();
    return handles.map((h) => ({ handle: h.handle }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return { title: "Not Found — UNDENIABLE" };

  return {
    title: product.title,
    description: product.seo?.description ?? product.description,
    openGraph: product.featuredImage
      ? { images: [{ url: product.featuredImage.url }] }
      : undefined,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) notFound();

  const price = product.priceRange.minVariantPrice;
  const defaultVariant =
    product.variants.find((v) => v.availableForSale) ?? product.variants[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm font-bold text-gray-500">
        <Link href="/" className="hover:text-pink-500 transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-800">{product.title}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        {/* ── Images ── */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-black bg-gray-100 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            {product.featuredImage && (
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText ?? product.title}
                fill
                className="object-cover"
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-black bg-gray-100"
                >
                  <Image
                    src={img.url}
                    alt={img.altText ?? `${product.title} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Info ── */}
        <div className="flex flex-col gap-6">
          <div>
            <h1
              className="text-4xl font-black tracking-tighter text-black md:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {product.title}
            </h1>
            <p className="mt-2 text-3xl font-black text-pink-500">
              ${parseFloat(price.amount).toFixed(2)}
            </p>
          </div>

          {/* Variant options */}
          {product.variants.length > 1 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    disabled={!variant.availableForSale}
                    className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition-all ${
                      variant.availableForSale
                        ? "border-black bg-white text-black hover:bg-pink-100 hover:border-pink-400"
                        : "border-gray-300 bg-gray-100 text-gray-400 line-through cursor-not-allowed"
                    }`}
                    data-variant-id={variant.id}
                    data-variant-title={variant.title}
                    data-variant-price={variant.price.amount}
                  >
                    {variant.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <AddToCartButton
            variantId={defaultVariant?.id ?? ""}
            title={product.title}
            price={price.amount}
            currency={price.currencyCode}
            image={product.featuredImage?.url ?? ""}
            disabled={!product.availableForSale}
          />

          {/* Description */}
          <div className="border-t-2 border-black pt-6">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Description
            </h3>
            <div
              className="text-base font-medium text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: product.descriptionHtml,
              }}
            />
          </div>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t-2 border-black pt-4">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border-2 border-black bg-yellow-100 px-3 py-1 text-xs font-bold text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
