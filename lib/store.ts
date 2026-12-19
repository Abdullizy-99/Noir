"use client";
import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, Provider } from "./api";
import { getProducts } from "./api";

type Line = { product: Product; qty: number };
type S = {
  provider: Provider; setProvider: (p: Provider) => void;
  lines: Line[]; open: boolean; setOpen: (o: boolean) => void;
  add: (p: Product, qty?: number) => void; setQty: (id: number, q: number) => void; remove: (id: number) => void; clear: () => void;
};
export const useStore = create<S>()(persist((set) => ({
  provider: "dummyjson", setProvider: (provider) => set({ provider, lines: [] }), // cart is cleared: product ids differ per API
  lines: [], open: false, setOpen: (open) => set({ open }),
  add: (p, qty = 1) => set((s) => {
    const ex = s.lines.find((l) => l.product.id === p.id);
    return { open: true, lines: ex ? s.lines.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + qty } : l)) : [...s.lines, { product: p, qty }] };
  }),
  setQty: (id, q) => set((s) => ({ lines: s.lines.map((l) => (l.product.id === id ? { ...l, qty: Math.max(1, q) } : l)) })),
  remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.product.id !== id) })),
  clear: () => set({ lines: [] }),
}), { name: "noir-store", partialize: (s) => ({ provider: s.provider, lines: s.lines }) }));

// Avoids hydration mismatch for values restored from localStorage.
export function useMounted() { const [m, setM] = useState(false); useEffect(() => setM(true), []); return m; }

const cache = new Map<string, Product[]>();
export function useProducts() {
  const provider = useStore((s) => s.provider);
  const [data, setData] = useState<Product[] | null>(cache.get(provider) ?? null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setError(null);
    if (cache.has(provider)) { setData(cache.get(provider)!); return; }
    setData(null);
    getProducts(provider).then((d) => { cache.set(provider, d); setData(d); }).catch((e) => setError(e.message));
  }, [provider]);
  return { products: data, error, loading: !data && !error };
}
