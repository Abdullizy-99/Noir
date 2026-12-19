import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Sora, Figtree } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { AuthProvider } from "@/lib/auth";
import { CartDrawer } from "@/components/cart-drawer";
const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = { title: "NOIR – Modern essentials", description: "Premium products, delivered fast." };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className={`${display.variable} ${sans.variable}`}>
      <AuthProvider><Navbar /><CartDrawer />{children}</AuthProvider>
      <footer className="mt-16 border-t md:mt-24">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-5 md:grid-cols-4 md:gap-10 md:py-14">
          <div className="col-span-2"><p className="font-display text-lg font-bold">NOIR</p><p className="mt-3 max-w-xs text-sm text-muted-foreground">Modern essentials, carefully chosen and delivered fast.</p></div>
          <div><p className="mb-3 font-semibold">Shop</p><ul className="space-y-2 text-sm text-muted-foreground"><li><Link href="/shop">All products</Link></li><li><Link href="/#categories">Categories</Link></li></ul></div>
          <div><p className="mb-3 font-semibold">Help</p><ul className="space-y-2 text-sm text-muted-foreground"><li>Shipping</li><li>Returns</li><li>Contact</li></ul></div>
        </div>
        <p className="border-t px-4 py-5 text-center text-xs text-muted-foreground">© 2026 NOIR. Demo store for portfolio purposes. Product data from public mock APIs.</p>
      </footer>
    </body></html>
  );
}
