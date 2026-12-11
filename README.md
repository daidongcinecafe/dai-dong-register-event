# Đại Đồng Register Event

A lightweight Cloudflare Worker landing page for `register.hoofoldies.com`. It embeds the existing Google Apps Script registration web app in a responsive iframe, keeping the custom domain in the browser address bar.

## Architecture

- Cloudflare Worker serves the branded registration shell.
- The existing Google Apps Script web app remains responsible for registration logic and data.
- The Google Apps Script URL is configured as `REGISTER_APP_URL` in `wrangler.toml`.

## Deploy with Wrangler

```bash
npm install --save-dev wrangler
npx wrangler login
npx wrangler deploy
```

Then add `register.hoofoldies.com` as a Custom Domain in the Worker settings (Workers & Pages → dai-dong-register-event → Settings → Domains & Routes).

## GitHub-connected deployment

This repository can also be connected to Cloudflare Workers Builds. Use `wrangler.toml` as the Worker configuration and `src/index.js` as the entry point.

## Important: Google Apps Script iframe permission

Google Apps Script HTML Service pages may refuse to load in an iframe unless the Apps Script project explicitly allows framing. If the embedded page displays a browser refusal or blank frame, inspect the Apps Script `doGet()` response and, if appropriate for the app, use:

```javascript
.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
```

Only enable this after reviewing the app's security model. Keep the Apps Script web app deployed and accessible to the intended audience. The page includes a direct-open fallback link in case embedding is unavailable.

## Health check

Visit `/health` on the deployed Worker. It should return JSON with `ok: true`.
