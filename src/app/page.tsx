import Link from "next/link";
import { getProducts } from "@/lib/shopify";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Starburst } from "@/components/common/Starburst";

export const revalidate = 3600;

export default async function HomePage() {
  let products;
  try {
    products = await getProducts(8);
  } catch (e) {
    products = null;
    console.warn("HomePage: Shopify not configured —", (e as Error).message);
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-200 via-yellow-100 to-blue-200 pb-16">
        {/* Starburst decorations */}
        <div className="absolute top-10 right-10 md:top-20 md:right-20">
          <Starburst />
        </div>
        <div className="absolute bottom-10 left-10 scale-75 rotate-45 opacity-60">
          <Starburst />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 md:pt-32">
          <div className="max-w-3xl">
            {/* Pill label */}
            <div className="mb-6 inline-block rounded-full border-2 border-black bg-yellow-300 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              🔥 FW26 Collection — Limited Drops
            </div>

            {/* Hero headline — Y2K oversized with gradient */}
            <h1
              className="text-5xl leading-none tracking-tight sm:text-7xl md:text-8xl lg:text-9xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              UNDENIABLE
            </h1>

            <p className="mt-4 max-w-lg text-lg font-semibold text-gray-700">
              Limited edition streetwear. Every drop is a numbered release.
              Once it&apos;s gone, it&apos;s gone forever.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-pink-500 px-8 py-3 text-base font-bold text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              >
                Shop Now
              </Link>
              <Link
                href="/drops"
                className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-8 py-3 text-base font-bold text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              >
                Latest Drops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      {products && (
        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="mb-8 flex items-center justify-between">
            <h2
              className="text-4xl font-black tracking-tighter text-black"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Featured Drops
            </h2>
            {products.length >= 8 && (
              <Link
                href="/collections/all"
                className="rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-bold text-black hover:bg-blue-100 transition-all"
              >
                View All →
              </Link>
            )}
          </div>
          <ProductGrid products={products} />
        </section>
      )}

      {/* ── Marquee Strip ── */}
      <div className="overflow-hidden border-y-2 border-black bg-blue-400 py-3">
        <div className="animate-marquee flex gap-8 whitespace-nowrap font-black text-sm uppercase tracking-wider text-white"
          style={{ fontFamily: "var(--font-heading)" }}>
          <span>Free shipping on orders over $75</span>
          <span>✦</span>
          <span>New drop every Friday</span>
          <span>✦</span>
          <span>Limited edition runs</span>
          <span>✦</span>
          <span>Authentic guaranteed</span>
          <span>✦</span>
          <span>Free shipping on orders over $75</span>
          <span>✦</span>
          <span>New drop every Friday</span>
          <span>✦</span>
          <span>Limited edition runs</span>
          <span>✦</span>
          <span>Authentic guaranteed</span>
          <span>✦</span>
        </div>
      </div>

      {/* ── CTA Section ── */}
      {!products && (
        <section className="mx-auto max-w-7xl px-4 py-16 text-center">
          <div className="inline-block rounded-2xl border-2 border-black bg-yellow-200 p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h2
              className="text-4xl font-black tracking-tighter text-black"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              STORE LOADING...
            </h2>
            <p className="mt-2 text-gray-700 font-semibold">
              Connect Shopify to populate products. Get started by setting up your <code className="bg-pink-200 px-2 py-0.5 rounded font-mono text-sm">SHOPIFY_STOREFRONT_API_URL</code> and <code className="bg-pink-200 px-2 py-0.5 rounded font-mono text-sm">SHOPIFY_ACCESS_TOKEN</code>.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
