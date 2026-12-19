"use client";
import Link from "next/link";
import { ShoppingBag, Hexagon, User } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useStore, useMounted } from "@/lib/store";
import { PROVIDER_LABEL, Provider } from "@/lib/api";
export function Navbar() {
  const { lines, setOpen, provider, setProvider } = useStore();
  const mounted = useMounted();
  const { user } = useAuth();
  const count = mounted ? lines.reduce((n, l) => n + l.qty, 0) : 0;
  return (
    <>
      <div className="bg-secondary px-4 py-2 text-center text-xs text-muted-foreground">Free shipping on orders over $75 · 30-day returns</div>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-wide"><Hexagon className="h-5 w-5" />NOIR</Link>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex"><Link href="/shop" className="hover:text-foreground">Shop all</Link><Link href="/#categories" className="hover:text-foreground">Categories</Link><Link href="/#deals" className="hover:text-foreground">Trending</Link></nav>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-muted-foreground"><span className="hidden sm:inline">Data source</span>
              <select value={mounted ? provider : "dummyjson"} onChange={(e) => setProvider(e.target.value as Provider)} aria-label="Data source" className="h-9 rounded-md border border-input bg-secondary px-2 text-xs text-foreground">
                {(Object.keys(PROVIDER_LABEL) as Provider[]).map((k) => <option key={k} value={k}>{PROVIDER_LABEL[k]}</option>)}
              </select>
            </label>
            <Link href={user ? "/account" : "/login"} aria-label={user ? "My account" : "Log in"} className="flex h-10 items-center gap-2 rounded-md border border-input px-3 text-sm hover:bg-secondary"><User className="h-4 w-4" /><span className="hidden sm:inline">{user ? "Account" : "Log in"}</span></Link>
            <button onClick={() => setOpen(true)} aria-label="Open cart" className="relative flex h-10 w-10 items-center justify-center rounded-md border border-input hover:bg-secondary">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">{count}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
