"use client";

import { type ReactNode } from "react";
// Thin hydration wrapper — Zustand persist handles the actual store.
// This provider exists as a mount point for future hydration-safe logic.
export function CartProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
