"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import { useStore } from "./store";

type Ctx = {
  user: User | null; loading: boolean; configured: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (name: string, email: string, password: string) => Promise<{ error: string | null; needsConfirm: boolean }>;
  signOut: () => Promise<void>;
  wishlist: number[]; toggleWishlist: (productId: number) => Promise<boolean>; // false => not logged in
};
const AuthCtx = createContext<Ctx>(null as unknown as Ctx);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const provider = useStore((s) => s.provider);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(!!supabase);
  const [rows, setRows] = useState<{ provider: string; product_id: number }[]>([]);

  // Restores the session on refresh (Supabase keeps it in localStorage) and listens for login/logout.
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { setUser(data.session?.user ?? null); setLoading(false); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !user) { setRows([]); return; }
    supabase.from("wishlist").select("provider, product_id").then(({ data }) => setRows(data ?? []));
  }, [user]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return "Supabase is not configured yet.";
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  }, []);
  const signUp = useCallback(async (name: string, email: string, password: string) => {
    if (!supabase) return { error: "Supabase is not configured yet.", needsConfirm: false };
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
    return { error: error ? error.message : null, needsConfirm: !error && !data.session };
  }, []);
  const signOut = useCallback(async () => { await supabase?.auth.signOut(); }, []);

  const wishlist = useMemo(() => rows.filter((r) => r.provider === provider).map((r) => r.product_id), [rows, provider]);
  const toggleWishlist = useCallback(async (productId: number) => {
    if (!supabase || !user) return false;
    const has = wishlist.includes(productId);
    // Optimistic update: UI changes instantly, database catches up.
    setRows((r) => (has ? r.filter((x) => !(x.provider === provider && x.product_id === productId)) : [...r, { provider, product_id: productId }]));
    const q = has
      ? supabase.from("wishlist").delete().match({ user_id: user.id, provider, product_id: productId })
      : supabase.from("wishlist").insert({ user_id: user.id, provider, product_id: productId });
    const { error } = await q;
    if (error) setRows((r) => (has ? [...r, { provider, product_id: productId }] : r.filter((x) => !(x.provider === provider && x.product_id === productId))));
    return true;
  }, [user, wishlist, provider]);

  return <AuthCtx.Provider value={{ user, loading, configured: !!supabase, signIn, signUp, signOut, wishlist, toggleWishlist }}>{children}</AuthCtx.Provider>;
}
