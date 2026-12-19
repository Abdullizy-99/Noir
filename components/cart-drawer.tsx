"use client";
import Link from "next/link";
import { useEffect } from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useStore, useMounted } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { money } from "@/lib/api";
import { Button } from "@/components/ui/button";
export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove } = useStore();
  const mounted = useMounted();
  const { user } = useAuth();
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f); }, [setOpen]);
  if (!mounted) return null;
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-label="Shopping cart" className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l bg-card transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b p-5"><h2 className="text-lg font-semibold">Your cart ({lines.length})</h2><button onClick={() => setOpen(false)} aria-label="Close cart"><X /></button></div>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {lines.length === 0 && <p className="pt-10 text-center text-muted-foreground">Your cart is empty.</p>}
          {lines.map(({ product: p, qty }) => (
            <div key={p.id} className="flex gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="h-20 w-20 rounded-md bg-neutral-100 object-contain p-1" />
              <div className="flex-1 text-sm">
                <p className="line-clamp-2 font-medium">{p.title}</p><p className="text-muted-foreground">{money(p.price)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => setQty(p.id, qty - 1)} aria-label="Decrease" className="rounded border border-input p-1"><Minus className="h-3 w-3" /></button>
                  <span className="w-6 text-center">{qty}</span>
                  <button onClick={() => setQty(p.id, qty + 1)} aria-label="Increase" className="rounded border border-input p-1"><Plus className="h-3 w-3" /></button>
                  <button onClick={() => remove(p.id)} aria-label="Remove" className="ml-auto text-muted-foreground hover:text-foreground"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-3 border-t p-5">
          <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{money(subtotal)}</span></div>
          <Button asChild size="lg" className="w-full" disabled={!lines.length}><Link href={user ? "/checkout" : "/login?next=/checkout"} onClick={() => setOpen(false)}>Checkout</Link></Button>
        </div>
      </aside>
    </div>
  );
}
