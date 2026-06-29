"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/store/cart";

function CartLineItem({
  item,
}: {
  item: ReturnType<typeof useCart.getState>["items"][number];
}) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-3">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-black bg-gray-100">
        {item.image && (
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            sizes="80px"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="font-bold text-gray-800">{item.title}</p>
          <p className="text-xs font-semibold text-gray-500">
            {item.variantTitle}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={() =>
                updateQuantity(item.variantId, item.quantity - 1)
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white text-black hover:bg-pink-100 transition-colors"
              aria-label={item.quantity === 1 ? "Remove item" : "Decrease quantity"}
            >
              {item.quantity === 1 ? (
                <Trash2 className="h-4 w-4" />
              ) : (
                <Minus className="h-4 w-4" />
              )}
            </button>
            <span className="w-8 text-center text-base font-bold text-black">
              {item.quantity}
            </span>
            <button
              onClick={() =>
                updateQuantity(item.variantId, item.quantity + 1)
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white text-black hover:bg-blue-100 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <span className="text-lg font-black text-pink-500">
            ${(parseFloat(item.price) * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { items, isOpen, closeCart } = useCart();

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + parseFloat(i.price) * i.quantity,
    0,
  );

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full border-l-2 border-black bg-yellow-50 sm:max-w-md">
        <SheetHeader className="border-b-2 border-black pb-4">
          <SheetTitle className="text-2xl font-black tracking-tighter text-pink-500">
            Your Cart ({totalQuantity})
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-1 py-4">
          {items.length === 0 ? (
            <p className="py-8 text-center font-bold text-gray-500">
              Your cart is empty.
            </p>
          ) : (
            items.map((item) => (
              <CartLineItem key={item.variantId} item={item} />
            ))
          )}
        </div>

        {items.length > 0 && (
          <>
            <Separator className="bg-black/10" />
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between text-lg font-black">
                <span className="text-gray-700">Total</span>
                <span className="text-pink-500">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <Button className="w-full rounded-full border-2 border-black bg-pink-500 py-6 text-base font-bold text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                CHECKOUT →
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
