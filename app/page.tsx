"use client";
import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import { useProducts } from "@/lib/store";
import { pretty, money } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard, GridSkeleton } from "@/components/product-card";
export default function Home() {
  const { products, error, loading } = useProducts();
  const top = products ? [...products].sort((a, b) => b.rating - a.rating) : [];
  const hero = top[0];
  const cats = products ? Array.from(new Set(products.map((p) => p.category))).slice(0, 4).map((c) => ({ c, p: products.find((x) => x.category === c)! })) : [];
  return (
    <main>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-6 sm:px-5 md:grid-cols-2 md:pb-16 md:pt-8">
        <div>
          <p className="mb-4 text-sm text-accent">New season, just landed</p>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-7xl">Modern essentials, built to last.</h1>
          <p className="mt-5 max-w-md text-base sm:mt-6 sm:text-lg text-muted-foreground">Thoughtfully chosen products across tech, home and style, with free shipping over $75.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg"><Link href="/shop">Shop now <ArrowRight className="h-4 w-4" /></Link></Button><Button asChild size="lg" variant="outline"><a href="#categories">Browse categories</a></Button></div>
        </div>
        <div className="relative aspect-[6/5] overflow-hidden rounded-3xl border bg-neutral-100">
          {hero ? (<>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.image} alt={hero.title} className="h-full w-full object-contain p-3" />
            <Link href={`/product/${hero.id}`} className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-lg border bg-background/90 p-3 backdrop-blur sm:bottom-4 sm:left-4 sm:right-4 sm:p-4">
              <div className="min-w-0"><p className="text-xs text-muted-foreground">Top rated</p><p className="line-clamp-1 text-sm font-medium">{hero.title}</p></div><span className="shrink-0 font-display font-semibold">{money(hero.price)}</span>
            </Link></>) : <div className="h-full w-full animate-pulse bg-secondary" />}
        </div>
      </section>

      <section className="border-y bg-card"><div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-8 sm:grid-cols-2 sm:gap-6 sm:px-5 md:grid-cols-4">
        {[[Truck, "Free shipping", "On orders over $75"], [RotateCcw, "Easy returns", "30-day window"], [ShieldCheck, "Secure checkout", "Encrypted payments"], [Headphones, "Real support", "Replies within a day"]].map(([I, t, d]: any) => (
          <div key={t} className="flex items-center gap-3"><I className="h-6 w-6 text-accent" /><div><p className="text-sm font-medium">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div></div>))}
      </div></section>

      <section id="categories" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-14 sm:px-5 md:pt-20">
        <h2 className="text-2xl font-bold sm:text-3xl">Shop by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-4">
          {cats.map(({ c, p }) => (
            <Link key={c} href="/shop" className="group overflow-hidden rounded-lg border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="aspect-square w-full bg-neutral-100 object-contain p-4 sm:p-6 transition-transform duration-300 group-hover:scale-105" />
              <p className="flex items-center justify-between gap-2 p-3 text-sm font-medium sm:p-4">{pretty(c)}<ArrowRight className="h-4 w-4 text-muted-foreground" /></p>
            </Link>))}
          {loading && Array.from({ length: 4 }).map((_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-lg bg-secondary" />)}
        </div>
      </section>

      <section id="deals" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-14 sm:px-5 md:pt-20">
        <div className="mb-8 flex items-end justify-between"><h2 className="text-2xl font-bold sm:text-3xl">Trending now</h2><Link href="/shop" className="text-sm text-muted-foreground hover:text-foreground">View all</Link></div>
        {error && <p className="text-muted-foreground">Couldn't load products. Check your connection and try another data source.</p>}
        {loading ? <GridSkeleton /> : <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">{top.slice(1, 9).map((p) => <ProductCard key={p.id} p={p} />)}</div>}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-5 md:pt-20"><div className="rounded-3xl border bg-card px-5 py-10 text-center sm:px-6 sm:py-14">
        <h2 className="mx-auto max-w-lg text-2xl font-bold sm:text-3xl">Get 10% off your first order</h2><p className="mt-3 text-muted-foreground">Join the list for new arrivals and offers. No spam.</p>
        <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"><Input type="email" placeholder="you@email.com" aria-label="Email address" /><Button type="button" className="h-11 sm:shrink-0">Subscribe</Button></form>
      </div></section>
    </main>
  );
}
