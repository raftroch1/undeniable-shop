"use client";

import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  variantId: string;
  title: string;
  price: string;
  currency: string;
  image: string;
  disabled?: boolean;
}

export function AddToCartButton({
  variantId,
  title,
  price,
  currency,
  image,
  disabled,
}: AddToCartButtonProps) {
  const { addItem, openCart } = useCart();

  return (
    <button
      disabled={disabled}
      onClick={() => {
        addItem({
          variantId,
          productHandle: "",
          title,
          variantTitle: "Default",
          price,
          currency,
          quantity: 1,
          image,
        });
        openCart();
      }}
      className={cn(
        "w-full rounded-full border-2 px-8 py-4 text-base font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200",
        disabled
          ? "border-gray-300 bg-gray-200 text-gray-400 shadow-none cursor-not-allowed"
          : "border-black bg-pink-500 text-white hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
      )}
    >
      {disabled ? "Sold Out" : "Add to Cart"}
    </button>
  );
}
