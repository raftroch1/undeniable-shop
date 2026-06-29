import type { Metadata } from "next";
import { Epilogue, Anton, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/store/cart-provider";

const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STOREFRONT_API_URL
  ? new URL(process.env.SHOPIFY_STOREFRONT_API_URL).origin
  : null;

const epilogue = Epilogue({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-heading",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UNDENIABLE",
    template: "%s — UNDENIABLE",
  },
  description: "Limited edition streetwear. Drops every Friday.",
  openGraph: {
    siteName: "UNDENIABLE",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
  other: SHOPIFY_STORE_DOMAIN
    ? {
        "preconnect": SHOPIFY_STORE_DOMAIN,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${epilogue.variable} ${anton.variable} ${jetbrainsMono.variable} min-h-full flex flex-col font-sans overflow-x-hidden`}
      >
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
