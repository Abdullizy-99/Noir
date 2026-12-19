"use client";
import { useMemo, useState } from "react";
import { useProducts } from "@/lib/store";
import { pretty } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { ProductCard, GridSkeleton } from "@/components/product-card";
import { cn } from "@/lib/utils";
export default function Shop() {
  const { products, loading, error } = useProducts();
  const [q, setQ] = useState(""); const [cat, setCat] = useState("all"); const [sort, setSort] = useState("featured"); const [max, setMax] = useState<number | null>(null);
  const cats = useMemo(() => (products ? Array.from(new Set(products.map((p) => p.category))) : []), [products]);
  const top = useMemo(() => (products ? Math.ceil(Math.max(...products.map((p) => p.price))) : 0), [products]);
  const list = useMemo(() => {
    if (!products) return [];
    let l = products.filter((p) => (cat === "all" || p.category === cat) && p.price <= (max ?? Infinity) && p.title.toLowerCase().includes(q.toLowerCase()));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [products, q, cat, sort, max]);
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Shop all</h1>
      <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:gap-4 md:flex-row md:items-center">
        <Input placeholder="Search products" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} className="md:max-w-xs" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="h-11 w-full rounded-md border border-input bg-secondary px-3 text-sm md:w-auto">
          <option value="featured">Featured</option><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
        <label className="flex items-center justify-between gap-3 text-sm text-muted-foreground md:justify-start">Up to ${max ?? top}
          <input type="range" min={1} max={top || 100} value={max ?? top} onChange={(e) => setMax(+e.target.value)} className="min-w-0 flex-1 accent-white md:w-40 md:flex-none" aria-label="Maximum price" /></label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
        {["all", ...cats].map((c) => <button key={c} onClick={() => setCat(c)} className={cn("rounded-full border px-3.5 py-2 text-sm sm:px-4 sm:py-1.5 transition-colors", cat === c ? "border-primary bg-primary text-primary-foreground" : "border-input text-muted-foreground hover:text-foreground")}>{c === "all" ? "All" : pretty(c)}</button>)}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{loading ? "Loading…" : `${list.length} products`}</p>
      <div className="mt-4">
        {error && <p className="text-muted-foreground">Couldn't load products. Try again or switch data source.</p>}
        {loading ? <GridSkeleton n={12} /> : list.length ? <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div> : <p className="py-20 text-center text-muted-foreground">No products match your filters.</p>}
      </div>
    </main>
  );
}
