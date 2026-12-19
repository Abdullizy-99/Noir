"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Star, Minus, Plus, Check } from "lucide-react";
import { getProduct, Product, money, pretty } from "@/lib/api";
import { useStore, useProducts } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { provider, add } = useStore();
  const { products } = useProducts();
  const [p, setP] = useState<Product | null>(null); const [err, setErr] = useState(false); const [img, setImg] = useState(0); const [qty, setQty] = useState(1);
  useEffect(() => { setP(null); setErr(false); setImg(0); getProduct(provider, Number(id)).then(setP).catch(() => setErr(true)); }, [id, provider]);
  if (err) return <main className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-5"><p className="text-muted-foreground">We couldn't find that product.</p><Button asChild className="mt-6"><Link href="/shop">Back to shop</Link></Button></main>;
  if (!p) return <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-5 sm:py-12 md:grid-cols-2 md:gap-10"><div className="aspect-square animate-pulse rounded-2xl bg-secondary" /><div className="h-96 animate-pulse rounded-2xl bg-secondary" /></main>;
  const related = (products ?? []).filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-12">
      <p className="mb-4 sm:mb-6 text-sm text-muted-foreground"><Link href="/shop" className="hover:text-foreground">Shop</Link> / {pretty(p.category)}</p>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.images[img]} alt={p.title} className="aspect-square w-full rounded-2xl bg-neutral-100 object-contain p-5 sm:p-8" />
          {p.images.length > 1 && <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">{p.images.slice(0, 5).map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <button key={i} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`} className={`h-16 w-16 overflow-hidden rounded-md border-2 bg-neutral-100 ${i === img ? "border-primary" : "border-transparent"}`}><img src={s} alt="" className="h-full w-full object-contain" /></button>))}</div>}
        </div>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{pretty(p.category)}</p>
          <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl md:text-4xl">{p.title}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{p.rating.toFixed(1)} · {p.reviews} reviews</div>
          <p className="mt-6 font-display text-3xl font-semibold">{money(p.price)}</p>
          <p className="mt-6 text-muted-foreground">{p.description}</p>
          {p.stock !== null && <p className="mt-4 flex items-center gap-2 text-sm text-accent"><Check className="h-4 w-4" />{p.stock > 0 ? `In stock (${p.stock} left)` : "Out of stock"}</p>}
          <div className="mt-8 flex items-center gap-3 sm:gap-4">
            <div className="flex items-center rounded-md border border-input"><button className="p-3" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-4 w-4" /></button><span className="w-8 text-center">{qty}</span><button className="p-3" aria-label="Increase" onClick={() => setQty(qty + 1)}><Plus className="h-4 w-4" /></button></div>
            <Button size="lg" className="flex-1" onClick={() => add(p, qty)}>Add to cart</Button>
          </div>
          <ul className="mt-8 space-y-2 border-t pt-6 text-sm text-muted-foreground"><li>Free shipping over $75</li><li>30-day returns</li><li>Secure checkout</li></ul>
        </div>
      </div>
      {related.length > 0 && <section className="mt-14 sm:mt-20"><h2 className="mb-6 text-2xl font-bold">You may also like</h2><div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div></section>}
    </main>
  );
}
