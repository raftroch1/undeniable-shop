"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles, X, Menu } from "lucide-react";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Shop", href: "/collections/all" },
  { label: "Drops", href: "/drops" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const { openCart, items } = useCart();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change / resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-black bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo — bold, Y2K style */}
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-black tracking-tighter text-pink-500 hover:text-blue-500 transition-colors"
          style={{ fontFamily: "var(--font-heading)" }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Sparkles className="h-5 w-5" />
          UNDENIABLE
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side — Cart + Hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-full border-2 border-black bg-yellow-300 px-4 py-2 text-sm font-bold text-black hover:bg-yellow-200 transition-all duration-200"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>

          {/* Hamburger — visible on mobile only */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden items-center justify-center rounded-full border-2 border-black bg-white p-2.5 text-black hover:bg-pink-100 transition-all duration-200"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu — slide-down panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-black bg-white px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border-2 border-black px-4 py-3 text-base font-bold text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
