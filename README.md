# NOIR – dark ecommerce store (Next.js + Tailwind + shadcn/ui + Zustand + Supabase)

## Run it
    npm install
    cp .env.example .env.local   # then paste your Supabase keys
    npm run dev                  # http://localhost:3000

## Supabase setup (free, ~5 minutes)
1. Go to supabase.com, sign up, click "New project".
2. Project Settings -> API: copy the Project URL and the anon public key into .env.local.
3. SQL Editor -> New query: paste supabase/schema.sql and click Run (creates the wishlist table with row-level security).
4. Authentication -> Providers -> Email: for quick testing, turn OFF "Confirm email" so signup logs you straight in.
   (Leave it on and the app shows a "check your email" screen instead.)
5. Restart `npm run dev` after editing .env.local.

## Product data (no setup needed)
DummyJSON and Fake Store API are free public APIs with no keys. See lib/api.ts. Switch between them from the navbar.

## Notes
Only the anon key goes in the frontend. Never put the service_role key in this project.
The /account route guard is client-side, which is fine for a frontend portfolio. Wishlist data is protected by row-level security in the database itself.
