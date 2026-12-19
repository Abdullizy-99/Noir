"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Plus, Heart } from "lucide-react";
import { Product, money, pretty } from "@/lib/api";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
export function ProductCard({ p }: { p: Product }) {
  const add = useStore((s) => s.add);
  const { wishlist, toggleWishlist } = useAuth();
  const router = useRouter();
  const saved = wishlist.includes(p.id);
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-colors hover:border-muted-foreground/40">
      <div className="relative bg-neutral-100">
        <Link href={`/product/${p.id}`} className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.title} loading="lazy" className="aspect-square w-full object-contain p-4 transition sm:p-5-transform duration-300 group-hover:scale-105" />
        </Link>
        <button onClick={async () => { if (!(await toggleWishlist(p.id))) router.push("/login"); }} aria-pressed={saved} aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-10 w-10 sm:right-3 sm:top-3 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black">
          <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-xs text-muted-foreground">{pretty(p.category)}</p>
        <Link href={`/product/${p.id}`} className="line-clamp-2 text-sm font-medium hover:underline">{p.title}</Link>
        <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{p.rating.toFixed(1)}</div>
        <div className="mt-auto flex flex-col items-stretch gap-2 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-base font-semibold sm:text-lg">{money(p.price)}</span>
          <Button size="sm" className="w-full sm:w-auto" onClick={() => add(p)} aria-label={`Add ${p.title} to cart`}><Plus className="h-4 w-4" />Add</Button>
        </div>
      </div>
    </div>
  );
}
export const GridSkeleton = ({ n = 8 }: { n?: number }) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">{Array.from({ length: n }).map((_, i) => <div key={i} className="h-72 animate-pulse sm:h-80 rounded-lg bg-secondary" />)}</div>
);
