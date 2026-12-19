"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useStore, useMounted } from "@/lib/store";
import { money } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export default function Checkout() {
  const { lines, clear } = useStore(); const mounted = useMounted();
  const [order, setOrder] = useState<string | null>(null);
  const { user, loading } = useAuth(); const router = useRouter();
  // Checkout needs an account: send visitors to log in, then bring them back here.
  useEffect(() => { if (!loading && !user) router.replace("/login?next=/checkout"); }, [loading, user, router]);
  if (!mounted) return null;
  if (loading || !user) return <main className="flex min-h-[50vh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></main>;
  const sub = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  const ship = sub === 0 || sub > 75 ? 0 : 6.99; const tax = sub * 0.08; const total = sub + ship + tax;
  if (order) return (
    <main className="mx-auto max-w-lg px-4 py-16 text-center sm:px-5 sm:py-24"><CheckCircle2 className="mx-auto h-14 w-14 text-accent" /><h1 className="mt-6 text-3xl font-bold">Thank you for your order</h1>
      <p className="mt-3 text-muted-foreground">Order {order} is confirmed. A receipt would be emailed to you in a real store.</p><Button asChild className="mt-8"><Link href="/shop">Continue shopping</Link></Button></main>);
  if (!lines.length) return <main className="mx-auto max-w-lg px-4 py-16 text-center sm:px-5 sm:py-24"><p className="text-muted-foreground">Your cart is empty.</p><Button asChild className="mt-6"><Link href="/shop">Go to shop</Link></Button></main>;
  const submit = (e: React.FormEvent) => { e.preventDefault(); setOrder("#NR-" + Math.floor(100000 + Math.random() * 900000)); clear(); };
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Checkout</h1>
      <div className="mt-8 grid gap-8 sm:mt-10 lg:gap-12 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={submit} className="space-y-4">
          <h2 className="text-lg font-semibold">Contact and shipping</h2>
          <Input required type="email" placeholder="Email" aria-label="Email" defaultValue={user.email ?? ""} />
          <div className="grid gap-4 sm:grid-cols-2"><Input required placeholder="First name" aria-label="First name" /><Input required placeholder="Last name" aria-label="Last name" /></div>
          <Input required placeholder="Address" aria-label="Address" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3"><Input required placeholder="City" aria-label="City" className="col-span-2 sm:col-span-1" /><Input required placeholder="State" aria-label="State" /><Input required placeholder="ZIP" aria-label="ZIP" /></div>
          <h2 className="pt-4 text-lg font-semibold">Payment</h2>
          <p className="rounded-md border bg-card p-3 text-sm text-muted-foreground">Demo only. No real payment is taken. Connect Stripe in test mode for a real flow.</p>
          <Button type="submit" size="lg" className="w-full">Place order · {money(total)}</Button>
        </form>
        <aside className="h-fit rounded-lg border bg-card p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold">Order summary</h2>
          <ul className="space-y-4">{lines.map(({ product: p, qty }) => (
            <li key={p.id} className="flex items-center gap-3 text-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="h-14 w-14 shrink-0 rounded bg-neutral-100 object-contain p-1" /><span className="line-clamp-2 min-w-0 flex-1">{p.title} × {qty}</span><span className="shrink-0">{money(p.price * qty)}</span></li>))}</ul>
          <dl className="mt-6 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{money(sub)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{ship ? money(ship) : "Free"}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Tax (8%)</dt><dd>{money(tax)}</dd></div>
            <div className="flex justify-between border-t pt-3 text-base font-semibold"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
