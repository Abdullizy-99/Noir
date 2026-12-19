"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useProducts } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
export default function Account() {
  const { user, loading, signOut, wishlist } = useAuth();
  const { products } = useProducts();
  const router = useRouter();
  // Route guard: wait for the session to load, then send visitors who aren't logged in to /login.
  useEffect(() => { if (!loading && !user) router.replace("/login"); }, [loading, user, router]);
  if (loading || !user) return <main className="flex min-h-[50vh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></main>;
  const saved = (products ?? []).filter((p) => wishlist.includes(p.id));
  const name = (user.user_metadata?.full_name as string) || user.email;
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-card p-4 sm:p-6">
        <div className="min-w-0"><p className="text-sm text-muted-foreground">Signed in as</p><h1 className="break-words text-2xl font-bold">{name}</h1><p className="break-all text-sm text-muted-foreground">{user.email}</p></div>
        <Button variant="outline" onClick={async () => { await signOut(); router.push("/"); }}><LogOut className="h-4 w-4" />Log out</Button>
      </div>
      <h2 className="mb-6 mt-12 text-2xl font-bold">Your wishlist</h2>
      {saved.length ? <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">{saved.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        : <div className="rounded-lg border border-dashed py-16 text-center text-muted-foreground">Nothing saved yet. Tap the heart on any product.<div><Button asChild className="mt-5"><Link href="/shop">Browse products</Link></Button></div></div>}
    </main>
  );
}
