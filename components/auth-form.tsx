"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle, MailCheck } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Errors = Partial<Record<"name" | "email" | "password" | "confirm", string>>;
function validate(mode: "login" | "signup", v: { name: string; email: string; password: string; confirm: string }): Errors {
  const e: Errors = {};
  if (mode === "signup" && v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (mode === "signup") {
    if (v.password.length < 8) e.password = "Use at least 8 characters.";
    else if (!/\d/.test(v.password) || !/[A-Za-z]/.test(v.password)) e.password = "Include at least one letter and one number.";
    if (v.confirm !== v.password) e.confirm = "Passwords don't match.";
  } else if (!v.password) e.password = "Enter your password.";
  return e;
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { signIn, signUp, configured } = useAuth();
  const router = useRouter();
  // Where to go after success (e.g. /checkout). Only same-site paths are accepted.
  const [next, setNext] = useState("/account");
  useEffect(() => { const n = new URLSearchParams(window.location.search).get("next"); if (n && n.startsWith("/") && !n.startsWith("//")) setNext(n); }, []);
  const qs = next !== "/account" ? `?next=${encodeURIComponent(next)}` : "";
  const [v, setV] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmSent, setConfirmSent] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setFormError(null);
    const errs = validate(mode, v); setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    if (mode === "login") {
      const err = await signIn(v.email, v.password);
      if (err) { setFormError(err); setBusy(false); } else router.push(next);
    } else {
      const { error, needsConfirm } = await signUp(v.name.trim(), v.email, v.password);
      if (error) { setFormError(error); setBusy(false); } else if (needsConfirm) { setConfirmSent(true); setBusy(false); } else router.push(next);
    }
  }

  if (confirmSent) return (
    <div className="mx-auto max-w-md px-4 py-16 text-center sm:px-5 sm:py-24"><MailCheck className="mx-auto h-12 w-12 text-accent" />
      <h1 className="mt-5 text-2xl font-bold">Check your email</h1><p className="mt-2 text-muted-foreground">We sent a confirmation link to <span className="break-all">{v.email}</span>. Click it, then <Link href={`/login${qs}`} className="underline">log in</Link>.</p></div>);

  const field = (k: keyof typeof v, label: string, type = "text", auto?: string) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-medium">{label}</label>
      <Input id={k} type={type} autoComplete={auto} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={errors[k] ? "border-red-500" : ""} />
      {errors[k] && <p id={`${k}-err`} className="mt-1.5 text-sm text-red-400">{errors[k]}</p>}
    </div>
  );
  return (
    <main className="mx-auto max-w-md px-4 py-10 sm:px-5 sm:py-16">
      <h1 className="text-2xl font-bold sm:text-3xl">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p className="mt-2 text-muted-foreground">{mode === "login" ? "Log in to see your account and wishlist." : "Save products to your wishlist and check out faster."}</p>
      {next === "/checkout" && <p className="mt-6 rounded-md border bg-card p-3 text-sm text-muted-foreground">Please log in or create an account to continue to checkout. Your cart is saved.</p>}
      {!configured && <p className="mt-6 flex gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-200"><AlertCircle className="h-4 w-4 shrink-0" />Supabase isn't configured. Add your keys to .env.local (see README).</p>}
      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        {mode === "signup" && field("name", "Full name", "text", "name")}
        {field("email", "Email", "email", "email")}
        {field("password", "Password", "password", mode === "login" ? "current-password" : "new-password")}
        {mode === "signup" && field("confirm", "Confirm password", "password", "new-password")}
        {formError && <p role="alert" className="flex gap-2 rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300"><AlertCircle className="h-4 w-4 shrink-0" />{formError}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}{mode === "login" ? "Log in" : "Create account"}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">{mode === "login" ? <>New here? <Link href={`/signup${qs}`} className="text-foreground underline">Create an account</Link></> : <>Already have an account? <Link href={`/login${qs}`} className="text-foreground underline">Log in</Link></>}</p>
    </main>
  );
}
