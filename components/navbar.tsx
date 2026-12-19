"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag, Hexagon, User, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useStore, useMounted } from "@/lib/store";
import { PROVIDER_LABEL, Provider } from "@/lib/api";

const LINKS = [
  { href: "/shop", label: "Shop all" },
  { href: "/#categories", label: "Categories" },
  { href: "/#deals", label: "Trending" },
];

export function Navbar() {
  const { lines, setOpen, provider, setProvider } = useStore();
  const mounted = useMounted();
  const { user } = useAuth();
  const [menu, setMenu] = useState(false);
  const count = mounted ? lines.reduce((n, l) => n + l.qty, 0) : 0;

  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);

  const select = (
    <select value={mounted ? provider : "dummyjson"} onChange={(e) => setProvider(e.target.value as Provider)} aria-label="Data source" className="h-9 rounded-md border border-input bg-secondary px-2 text-xs text-foreground">
      {(Object.keys(PROVIDER_LABEL) as Provider[]).map((k) => <option key={k} value={k}>{PROVIDER_LABEL[k]}</option>)}
    </select>
  );

  return (
    <>
      <div className="bg-secondary px-4 py-2 text-center text-xs text-muted-foreground">Free shipping on orders over $75 · 30-day returns</div>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-5">
          <div className="flex items-center gap-1">
            <button onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="-ml-2 flex h-10 w-10 items-center justify-center rounded-md hover:bg-secondary md:hidden">
              {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-wide"><Hexagon className="h-5 w-5" />NOIR</Link>
          </div>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {LINKS.map((l) => <Link key={l.href} href={l.href} className="hover:text-foreground">{l.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <label className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex"><span className="hidden lg:inline">Data source</span>{select}</label>
            <Link href={user ? "/account" : "/login"} aria-label={user ? "My account" : "Log in"} className="flex h-10 items-center gap-2 rounded-md border border-input px-3 text-sm hover:bg-secondary"><User className="h-4 w-4" /><span className="hidden sm:inline">{user ? "Account" : "Log in"}</span></Link>
            <button onClick={() => setOpen(true)} aria-label="Open cart" className="relative flex h-10 w-10 items-center justify-center rounded-md border border-input hover:bg-secondary">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">{count}</span>}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="border-t bg-background md:hidden" aria-label="Mobile">
            <div className="mx-auto max-w-7xl px-4 py-2 sm:px-5">
              {LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className="flex h-12 items-center border-b text-base last:border-b-0">{l.label}</Link>)}
              <label className="flex items-center justify-between gap-3 border-t py-3 text-sm text-muted-foreground sm:hidden">Data source{select}</label>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
