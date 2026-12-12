# THE / COACH — Online Personal Training with Dahlia

A fast, dependency-free static website (vanilla HTML/CSS/JS — no frameworks,
no build step) with light/dark themes, an 8-hour welcome-offer countdown,
and MOTI, a guided assistant that prepares a visitor's first message to
Dahlia. Optional live AI chat runs through a Cloudflare Pages Function
backed by Google Gemini.

## Project layout

```
site/                  ← the website itself (deploy this folder)
  index.html
  styles.css
  config.js            ← EASY CONFIG: WhatsApp, Snapchat, offer, lead email
  app.js               ← site logic (reads config.js)
  images/              ← site photos
functions/api/chat.ts  ← Cloudflare Pages Function for MOTI live chat
.dev.vars.example      ← placeholder env vars for local Gemini testing
.gitignore             ← keeps .env / .dev.vars secrets out of git
```

## Run it locally

Any static server works, e.g. from the `site/` folder:

```bash
python3 -m http.server 8000
# open http://127.0.0.1:8000
```

Opening `index.html` directly from disk also works for everything except
live chat (which needs the function below).

## Change contact details (easy — one file)

Edit **`site/config.js`** only, then re-upload that one file:

- `whatsappNumber` — digits with country code, e.g. `"15551234567"`.
  While empty, MOTI copies visitor questions and opens Snapchat instead;
  once set, unknown questions from MOTI open WhatsApp with the visitor's
  name, email and question prefilled.
- `snapchatUsername` — without `@` (currently `pricilladegrant`).
- `offerHours` — welcome-offer countdown length (currently `8`).
- `discountLabel` — optional offer wording; empty uses the translated default.
- `leadEmail` — optional, reserved for a future email route.

Never put API keys in `config.js` — secrets stay in hosting secret settings.

## Configure before launch (in `site/config.js`)

| Setting | Current value | What to do |
| --- | --- | --- |
| `whatsappNumber` | `"000000"` (placeholder) | Replace with Dahlia's real number, digits only incl. country code, e.g. `"9665xxxxxxxx"`. While it's a placeholder, the site shows `000000` and MOTI copies the message instead of opening WhatsApp. |
| `instagramUrl` | `""` | Set to Dahlia's Instagram URL, or leave empty to show "Details coming soon". |
| `email` | `""` | Set to Dahlia's email, or leave empty. |
| `discountLabel` / `offerText` | generic welcome-offer wording | Put the real offer here when decided (e.g. a percentage). Nothing on the site invents a price or discount. |
| `offerHours` | `8` | Length of the welcome-offer window per visitor. |

The countdown starts on a visitor's first visit and is stored in their
browser (`localStorage`), so returning visitors see their remaining time.
It is a marketing timer per browser, not a server-enforced deadline.

Stories currently shows clearly-labelled **sample/demo reviews** — replace
them with real Google Maps reviews when available (see the TODO comment in
`index.html`).

## Deploy option A — GitHub Pages (static only, free shareable link)

1. Push this repo to GitHub.
2. Repo → Settings → Pages → Source: deploy from branch.
3. Serve the `site/` folder (either set it as the publishing source if your
   setup allows, or move its contents to the repo root / `docs/`).
4. You get a public `https://<username>.github.io/<repo>/` link to share.

MOTI's guided questionnaire works fully here; free-text live chat will show
the friendly fallback because there is no `/api/chat` function.

## Deploy option B — Cloudflare Pages (static + Gemini live chat)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the
   GitHub repo.
2. Build settings: no build command; output directory `site`.
   The `functions/` folder at repo root is picked up automatically, giving
   you `POST /api/chat` on the same domain.
3. Get a Gemini API key from Google AI Studio (aistudio.google.com/apikey).
4. In the Pages project → Settings → Environment variables, add
   `GEMINI_API_KEY` as a **secret** (optionally `GEMINI_MODEL`, default
   `gemini-2.5-flash`), then redeploy.
5. Share the `*.pages.dev` link (or attach a custom domain).

**Never commit the API key.** It lives only in Cloudflare's secret store
(production) or a local `.dev.vars` file (git-ignored). Copy
`.dev.vars.example` to `.dev.vars` for local testing with Wrangler:

```bash
npx wrangler pages dev site
```

## Features

- Light + dark themes (toggle in nav, respects system preference on first
  visit, remembered afterwards, no flash of wrong theme)
- 8-hour welcome-offer card with live countdown
- MOTI assistant: guided questionnaire (goal, experience, days/week,
  equipment, timeline, limitations, name/contact) producing a ready-to-send
  first message with copy + WhatsApp actions; free-text questions try the
  Gemini endpoint and fall back gracefully
- Accessible dialogs/accordion/tabs, keyboard navigation, focus states,
  `prefers-reduced-motion` support, responsive from 390px up
- Semantic HTML, meta description + Open Graph tags, lazy-loaded images
