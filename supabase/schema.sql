-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists public.wishlist (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  product_id integer not null,
  created_at timestamptz not null default now(),
  unique (user_id, provider, product_id)
);
alter table public.wishlist enable row level security;
-- Each user can only see and change their own rows
create policy "read own wishlist" on public.wishlist for select using (auth.uid() = user_id);
create policy "add to own wishlist" on public.wishlist for insert with check (auth.uid() = user_id);
create policy "remove from own wishlist" on public.wishlist for delete using (auth.uid() = user_id);
