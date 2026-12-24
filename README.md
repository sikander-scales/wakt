# Wakt web (Next.js)

Pages: `/` landing page (mockups are pure HTML and CSS, no images), `/s/<code>` shared schedule, `/privacy`, `/delete-account`, `/reset` (password reset).

## Environment variables
Vercel > Project > Settings > Environment Variables (all four, for Production):

| Name | Example |
|---|---|
| `SUPABASE_URL` | `https://abcdxyz.supabase.co` |
| `SUPABASE_ANON_KEY` | anon or `sb_publishable_...` key |
| `PLAY_URL` | your Google Play link (can be empty until you publish) |
| `CONTACT_EMAIL` | `support@yourdomain.com` |

**Never add a `NEXT_PUBLIC_` prefix.** These are read only on the server (`lib/supabase.js` imports `server-only`),
so the browser never receives them: pages are rendered on the server and the browser gets finished HTML.
Never put `service_role` / `sb_secret_` / Groq keys here either.

## Run locally
```bash
cp .env.example .env.local   # fill it in
npm install
npm run dev
```

## Deploy on Vercel
Import the repo, Framework Preset **Next.js** (auto), Root Directory `./`, no overrides. Add the env vars above, deploy.
Remove any old `vercel.json` / `build-config.js` / static files from the earlier static version of the site.

## Supabase settings that go with it
1. Authentication > URL Configuration: Site URL = your site (e.g. `https://wakt-blue.vercel.app`).
2. Authentication > Email Templates > Reset Password: use this link so the reset happens on the server:
   ```html
   <h2>Reset your password</h2>
   <p><a href="{{ .SiteURL }}/reset?token_hash={{ .TokenHash }}&type=recovery">Choose a new password</a></p>
   ```
