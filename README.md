# Luxury Digital Wedding Invitation

A React + Vite wedding invitation with animated envelope, responsive invitation sections, gallery lightbox, live countdown, Google Maps directions, guest RSVP form, and selectable local background music.

## Start

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually http://localhost:5173).

## Personalize

Edit `src/data/weddingData.js` to change names, wedding date/time, venue addresses, dress code, story and gallery images. Replace the remote gallery image URLs with your own hosted images or files placed in `public/images/wedding/` (use paths such as `/images/wedding/photo-1.jpg`). Update the hero image URL in `src/index.css`.

## Supabase RSVP setup

1. Create a Supabase project at https://supabase.com.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. In Supabase SQL Editor, run the contents of `supabase/schema.sql`.
5. Restart Vite after changing environment variables: stop it with Ctrl+C, then run `npm run dev`.

Only the anon/public key belongs in the frontend. Never put a Supabase `service_role` key in `.env.local` or client code. The supplied RLS policy allows RSVP inserts only; guest records are not publicly readable.

## Music

The music player lets the visitor select an audio file from their own device. The browser plays it locally and does not upload it. Browsers generally require a user gesture before audio playback.

## Production build

```bash
npm run build
npm run preview
```

The build output is `dist/`. Deploy that folder to a static hosting provider such as Vercel or Netlify.
