# Sealed End-of-Year Letters

A reusable, interactive keepsake letter web app where each recipient gets their own timed wax-sealed envelope, custom chapters, keepsake thank-you deck, raincheck voucher, midnight 2027 lantern transition, cursive signature, and pre-filled email reply button.

## Adding a Letter for Someone New

1. Copy [`src/letters/_template.ts`](./src/letters/_template.ts) to `src/letters/<name>.ts` (for example `src/letters/tunde.ts`).
2. Fill in their `slug`, `recipientShort`, `recipientFull`, `unlockAtIso`, `previewKey`, and letter copy.
3. Register the new letter inside [`src/letters/index.ts`](./src/letters/index.ts).
4. Push to `main` and share their unique link:
   - `https://<your-site>/#<slug>` (or `?to=<slug>`)

## Previewing Before Unlock Time

Append `?preview=<previewKey>` to the URL:
- Bisola's letter: `?preview=dear-b` (or `#b?preview=dear-b` / `?to=b&preview=dear-b`)

Visitors without the preview key only see the sealed envelope and live countdown until `unlockAtIso` arrives.

## Current Letters

| Recipient | Link Slug | Unlock Time | Preview Key |
| --- | --- | --- | --- |
| Bisola (`B`) | `#b` (default) | Dec 31, 2026 · 11:45 PM WAT | `dear-b` |
| Dr Manga (`M`) | `#dr-manga` | Dec 31, 2026 · 11:45 PM WAT | `for-manga` |
| Abdul (`A`) | `#abdul` | Dec 31, 2026 · 11:45 PM WAT | `for-abdul` |
| Tobi (`T`) | `#tobi` | Dec 31, 2026 · 11:45 PM WAT | `for-tobi` |
| Pastor T (`T`) | `#pastor-t` | Dec 31, 2026 · 11:45 PM WAT | `for-pastor-t` |
| Daddy / Pastor Ken (`K`) | `#daddy` | Dec 31, 2026 · 11:45 PM WAT | `for-daddy` |
| Mummy (`M`) | `#mummy` | Dec 31, 2026 · 11:45 PM WAT | `for-mummy` |
| Boluwatife (`B`) | `#bolu` | Dec 31, 2026 · 11:45 PM WAT | `for-bolu` |

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Hosting Notes

This app uses relative asset paths (`base: './'`) and hash/query routing, so it works out of the box on both **GitHub Pages** and **Vercel**.

- **GitHub Pages**: Push to `main` with **Settings → Pages → Source: GitHub Actions**. *(Note: GitHub requires GitHub Pro/Team to publish Pages from a **private** repository.)*
- **Vercel (free for private repos)**: Import this private GitHub repository in Vercel — it builds and serves privately from GitHub with zero extra config.
