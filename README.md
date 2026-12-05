# HarixDigi website

Next.js (App Router), server-side rendered on every request. Needs a current Node.js LTS.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start   # production

## Before launch
- `lib/content.js`: set your real email, social links, services and industries.
- Replace the sample case studies (or remove them). Don't publish them as real work.
- Write the Privacy Policy and Data Protection Notice pages.
- Contact form: copy `.env.example` to `.env.local` and set `CONTACT_WEBHOOK_URL`.
  Until then the form tells visitors to email you.

## Deploying
SSR needs a Node server: use Vercel, Render, Railway or your own VPS, not static hosting.
