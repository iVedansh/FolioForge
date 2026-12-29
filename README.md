# FolioForge

Portfolio builder with resume and LinkedIn PDF import, email/password and Google sign-in, saved drafts, history, native 3D previews and independent ZIP exports. This is a release candidate, not a verified public production release.

## Local setup

Use Node.js 22+ (at least 22.0 for this branch; Node 24 LTS recommended), npm, MongoDB Atlas or local MongoDB, and optionally Google OAuth and Resend. Copy `.env.example` to `.env.local` (Windows: `copy .env.example .env.local`; Unix: `cp .env.example .env.local`). Keep existing credentials when upgrading. Generate NEXTAUTH_SECRET with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Google callback: `http://localhost:3000/api/auth/callback/google`.

Run `npm install`, then `npm test`. For Windows use `start-studio.cmd network`. Alternatively install dependencies in each `server/native-*` directory using its lockfile (`npm ci`, or `pnpm install --frozen-lockfile` for Keyboard), then run `npm run studio` on Windows, Linux or macOS. The new launcher requires dependencies already installed and starts runtimes before selection. Open http://localhost:3000. `npm run dev` starts only the main app.

## Production gates

- Retain the included root package-lock.json, run npm ci, npm audit, npm run typecheck, npm test and npm run build. Do not blindly force audit fixes.
- Build and host the four native runtimes on HTTPS origins and configure FF_CHARACTER_URL, FF_GLOBE_URL, FF_KEYBOARD_URL and FF_NETWORK_URL. Never enable local preview flags on public hosting.
- Configure NEXTAUTH_URL to the public HTTPS origin and, when enabling email delivery, a verified Resend sender. For a private beta explicitly set FF_REQUIRE_EMAIL_VERIFICATION=false; no email recovery is available without a mail provider. Production defaults to verification if unset. Set FF_TRUSTED_IP_HEADER to a single-IP header overwritten by your trusted proxy; block direct access to the origin. Missing/invalid client IP rejects public production authentication rate-limit checks. Local development retains a shared fallback bucket.
- Full CSP remains report-only; frame-ancestors, object-src and base-uri are enforced. Nonce migration needs isolated preview documents and browser compatibility tests.
- Account deletion is opt-in via FF_ENABLE_ACCOUNT_DELETION=true and requires MongoDB replica-set transactions. Test with disposable accounts. A minimal identity tombstone remains; deleted Google identities can register again in a fresh owner namespace and browser-local data is not cleared by the server.
- Verify real database account isolation, concurrent saves, email delivery, browser interactions and independent exports. Clear asset rights using LICENSE-INVENTORY.md before public distribution.

## Maintenance

`npm run typecheck` checks TypeScript; `npm test` runs the dependency-light regression suite. Historical changes are in CHANGELOG.md. Persistent Character/Globe previews, external media storage, further modularization and full browser integration tests remain outstanding. Back up MongoDB before upgrades.
