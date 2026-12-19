// One common Product shape. Each provider maps its own response into it,
// so the UI never needs to know which API is active.
export type Provider = "dummyjson" | "fakestore";
export type Product = { id: number; title: string; price: number; image: string; images: string[]; category: string; description: string; rating: number; reviews: number; stock: number | null };

const BASE: Record<Provider, string> = { dummyjson: "https://dummyjson.com", fakestore: "https://fakestoreapi.com" };
export const PROVIDER_LABEL: Record<Provider, string> = { dummyjson: "DummyJSON", fakestore: "Fake Store API" };

const fromDummy = (p: any): Product => ({ id: p.id, title: p.title, price: p.price, image: p.thumbnail, images: p.images?.length ? p.images : [p.thumbnail], category: p.category, description: p.description, rating: p.rating ?? 0, reviews: p.reviews?.length ?? 0, stock: p.stock ?? null });
const fromFake = (p: any): Product => ({ id: p.id, title: p.title, price: p.price, image: p.image, images: [p.image], category: p.category, description: p.description, rating: p.rating?.rate ?? 0, reviews: p.rating?.count ?? 0, stock: null });

export async function getProducts(provider: Provider): Promise<Product[]> {
  if (provider === "dummyjson") {
    const r = await fetch(`${BASE.dummyjson}/products?limit=100`); if (!r.ok) throw new Error("Failed to load products");
    return (await r.json()).products.map(fromDummy);
  }
  const r = await fetch(`${BASE.fakestore}/products`); if (!r.ok) throw new Error("Failed to load products");
  return (await r.json()).map(fromFake);
}
export async function getProduct(provider: Provider, id: number): Promise<Product> {
  const r = await fetch(`${BASE[provider]}/products/${id}`); if (!r.ok) throw new Error("Product not found");
  const j = await r.json(); return provider === "dummyjson" ? fromDummy(j) : fromFake(j);
}
export const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
export const pretty = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
