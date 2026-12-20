# FolioForge V11 — full-stack foundation

Requires Node.js 22, npm, MongoDB Community or Atlas Free, and Google OAuth credentials. No paid service is required for local development.

1. Install Node.js and MongoDB Community (or use Docker Desktop where its license permits). Start MongoDB locally, or run `docker compose up -d` for a local-only development database. Alternatively create an Atlas free cluster and a restricted database user.
2. Copy `.env.example` to `.env.local` (Windows CMD: `copy .env.example .env.local`). Set MONGODB_URI. For Atlas use its connection string with database name folioforge. Never commit this file.
3. Generate a secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` and paste into NEXTAUTH_SECRET.
4. In Google Cloud Console create a project, configure Google Auth Platform consent screen, add yourself as test user if needed, and create a Web application OAuth client. Add authorized redirect URI `http://localhost:3000/api/auth/callback/google`. Copy client ID and secret to GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET. No paid Google API is needed for standard sign-in.
5. Run `npm install`, then `npm run dev`. Open http://localhost:3000. Sign in with Google. Create a portfolio, edit it, click Save changes, and download ZIP. Save before leaving the editor.

The four V10 template adapters are server-only; preview and export require authentication. The exported index.html is independent of the database; WebGL Studio still loads Three.js from CDN. Original licenses are included in applicable exports. Database operations filter by authenticated Google subject. The history retains up to ten snapshots per portfolio. The editor uses debounced server rendering and sandboxed iframe previews; it reloads the iframe on edits. No email/password authentication, uploads, original keyboard integration, rate limiting, or production deployment hardening yet. The login artwork and CSS are retained from V10; the editor is rebuilt in React. The dashboard currently uses text cards, not interactive thumbnails. No migration of browser-local V10 drafts is provided; keep V10 and its exports.

## Verification limitations
Dependency installation was blocked by network DNS in the build environment. No npm build, MongoDB integration, OAuth or browser test was possible. This is a development foundation, not production-ready. Run npm install and npm run build locally before deploying; audit dependencies and implement rate limits, upload controls, CSP, backups, HTTPS and account deletion before public launch. The supplied original keyboard assets remain unintegrated pending framework and asset license review.

## V12 studio restoration
Restores visual template cards using authenticated server-generated sample documents, branded header, numbered editor steps, progress, back/continue and expanded preview. Copy your existing V11 .env.local privately into this folder. Existing MongoDB drafts remain available with the same database and account. No new original templates in this release. Dependency installation, build and browser tests are still required.

## V13 changes
Keep your existing .env.local privately. Email accounts use salted scrypt hashes; Google and email accounts are separate identities, even with the same email. Email verification, password recovery and distributed rate limiting are not implemented; do not deploy publicly until these are added. Preview errors now surface in the interface and server terminal. New template selections are unsaved until Save changes. Existing drafts are not deleted. Next config externalizes jsdom to avoid bundling its Node-only dependencies. Full integration testing is required.

## V13.1 repair
Restored HTML escaping; reused in-flight database connections; increased selection and connection timeouts to 30 seconds. Database failures return a separate 503 message. Run `npm test` after installing dependencies to check all four complete renderers. Raw template generation passed for empty and populated inputs; full DOM tests and Next.js build could not run in the packaging environment because npm DNS failed. Atlas connectivity must be tested on your machine.

## V13.2 renderer repair
The renderer no longer imports JSDOM. All four complete HTML generators are tested with empty and populated data using `npm test` (no dependencies required for these tests). The authenticated preview API does not require a database connection for rendering. Chromium sandboxed iframe checks were performed on generated documents, not on the running Next.js application. External WebGL requests were blocked during these checks. The full Next.js build, MongoDB and authentication require local verification. The dependency audit is not resolved; do not deploy publicly until patched and tested. Do not use npm audit fix --force blindly. If Grammarly adds data-gr-* attributes to the body, disable it on localhost or test in an extension-free browser window.

## V14 integration status
Four new adapters: 3D Keyboard (Naresh Khatri original keycap GLB, new Three.js runtime), Bento Workspace (Mayank Agarwal CSS), Minimal Terminal (Ryan Fitzgerald CSS), Motionfolio (Vito Medlej CSS). These are not full upstream application ports. The keyboard does not include upstream Chibi runtime, multiplayer, or GSAP sequences. CDN access is required for its 3D view; skill buttons remain usable without WebGL. Original MIT notices are included. Other supplied projects remain pending, including the unlicensed asad-albadi project which must not be redistributed without permission. Existing dependencies are unchanged; audit findings remain unresolved. Run npm test before npm run dev. Tests cover generated HTML, not the full Next.js application or live GPU rendering.
