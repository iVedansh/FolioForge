# FolioForge changelog

Historical release notes (original wording, not independently verified).

## ACCOUNT-SECURITY

# Account security release
Uses existing MongoDB rather than adding Redis. Atomic fixed-window counters with TTL persist across restarts. Login limits are 40/IP and 8/IP-email per 10 minutes; registration 5/IP and 3/email per hour. Configure FF_TRUSTED_IP_HEADER only behind a proxy that strips incoming copies and sets a single verified IP. Otherwise all clients share an unknown bucket (safe but restrictive). Direct public access must be blocked. Fixed windows and distributed attacks remain limitations.

Email delivery uses Resend HTTP API, no new package. Set FF_RESEND_API_KEY, FF_MAIL_FROM (verified sender), NEXTAUTH_URL. Verification is mandatory in production and opt-in in development via FF_REQUIRE_EMAIL_VERIFICATION=true. Existing credential accounts must use Resend verification when enforcement is enabled. Google verified sign-in unchanged. Reset and verification links use random tokens, SHA-256 stored hashes, atomic single-use consumption, 30-minute and 24-hour expiry respectively. Password reset invalidates existing credential sessions on next server session check. Mail requests return generic responses; failed delivery can be retried after rate limit. Account deletion remains pending.

Tests cover pure token, IP and bucket logic, not live MongoDB or mail. Production build requires dependencies. Verify proxy setup, TTL index creation, mail delivery, concurrent requests and browser login/reset before public deployment. No credentials included.


## CREATIVE-UPDATE

Creative collection update
Run start-studio.cmd network to enable Original Network and Motion Grid. Copy your private .env.local from the working installation; it is not included.
Cleanfolio is hidden from new selections but existing drafts remain supported. Recent cards show template artwork, not personalized screenshots. Network and Motion Grid thumbnails are illustrative; Keyboard uses a crop of the original screenshot with a generic name. Original license notices remain included.
Motion Grid adapts animated-grid-pattern and blur-fade from supplied project 17 (license included); it is a motion-based editorial template, not a native 3D application. Network uses the existing Vanta engine and additional card motion. Both share port 3020. Keyboard preserves original key positions and logos for known skills; custom skills occupy available slots. Decorative keys are not claimed skills.
Existing renderer tests passed; changed TS/TSX syntax checked. Full dependency build, GPU rendering and performance measurements not verified. Keep previous working installation. No production security certification.


## DATABASE-EFFICIENCY

# Database efficiency update

- Dashboard list projects only ID, updated timestamp, name, role and template. Duplicate fetches the full owner-scoped draft before creating a copy.
- History JPEG images are content-addressed within each portfolio document. Checkpoint saves atomically repack the latest ten snapshots, migrate legacy inline history, and discard unreferenced history media. Current portfolio images remain inline. API restores original history data for existing editor and export compatibility. No cross-account sharing or external storage dependency.
- This is not object storage: current images and history may still overlap, and full history responses still contain inline images. Back up MongoDB before upgrading; older application versions cannot interpret packed history. Account deletion is deferred pending safe reauthentication for both Google and password accounts and session revocation/cleanup design.
- Tests: npm test (73 tests); production build unavailable without installed Next.js. Live MongoDB and browser tests not performed.


## HOSTING-AND-SAVE-PROTECTION

# Hosting and save protection

The 3D Keyboard adaptation uses its pre-atmosphere base colors again; motion and typography polish remain. Original Keyboard assets are unchanged.

Local Windows startup: `start-studio.cmd network`. Local production startup explicitly enables loopback previews. Public production defaults to no loopback previews. Configure separate trusted HTTPS origins (root URLs, no paths) on the main app server:

- FF_CHARACTER_URL
- FF_GLOBE_URL
- FF_KEYBOARD_URL
- FF_NETWORK_URL (also Motion Grid)

Build and host each native runtime separately using its existing build scripts. Configure `NEXT_PUBLIC_FF_STUDIO_ORIGIN` on Globe, Keyboard and Network at build time, and `VITE_FF_STUDIO_ORIGIN` on Character, to the exact HTTPS origin of the main app. Configure runtime hosting frame-ancestors to permit that origin. Do not enable FF_ALLOW_LOCAL_PREVIEWS on public hosts. Missing runtime configuration leaves editing/export available with an unavailable-preview message. Only use trusted runtime hosts: portfolio content is passed to them in URL fragments and messages. No hosting services were provisioned in this release.

Existing drafts use updatedAt as a revision. PUT requires If-Match; missing revision returns 428, stale revision returns 409. The database update matches owner, ID and revision atomically. On conflict, local edits remain in the editor; copy them before reopening the latest draft. No automatic merge is implemented.

Tests: 65/65 Node regression tests passed, including configuration and source-wiring checks. TypeScript transpilation syntax checks passed. Production build blocked by missing Next executable; no live MongoDB concurrency, hosted iframe or browser visual tests performed. Security roadmap (shared rate limiting, account lifecycle, enforced CSP, lockfile/audit, licensing) remains pending.


## NATIVE-INTEGRATION

# Native character integration (experimental)
Run start-character.cmd in a separate CMD window, then run the existing FolioForge server on port 3000. Select Original Character. The preview runs the original Vite application on port 3016 using the already installed dependencies. Export includes the native project and customized JSON. No cloud deployment support yet.

Original character and GSAP modules retained. Content adapters are source-level only; no build or GPU verification here. About/skills structural anchors remain for animation timelines; some original links, game branding and loading behavior still require review. Preview reloads on edits. Other eight templates unchanged. Original asset rights require review before public redistribution.


## NATIVE-KEYBOARD-UPDATE

Original Keyboard replaces the simplified keyboard in the featured gallery. Enter comma-separated skills to enable the native scene. Uses the original Chibi runtime, model, key interaction and GSAP motion modules; content sections are adapted, not original pixel-identical sections. No multiplayer or original contact form integration. Start with start-studio.cmd using existing dependencies. Keyboard uses port 3019. Old saved template IDs remain supported. Build and GPU tests still required. Original source MIT license included; third-party assets require review before public redistribution.


## ORIGINAL-DESIGN-UPDATE

# Original design update (development build)

- Keyboard: fixed 24-key board, original local logo textures, original hero component and scroll wrapper. Unused keys are decorative and not claimed skills. User skills beyond 24 remain in the About section. Keyboard text updates use postMessage without reloading when skills and motion are unchanged.
- WebGL Studio: original English HTML/CSS, original Three.js scene and original interaction scripts from source 03, with personalized content and no original contact/resume links.
- Original Network: original source 05 Vanta hero and motion utilities, original styles, adapted content sections. Run start-network.cmd in a second terminal or start-studio.cmd network to enable it. No actual thumbnail yet.
- Original Character and Globe retained. Other templates unchanged.
- Tests: npm test (renderer only). Full Next builds and GPU tests not performed. External fonts and WebGL CDN require internet. Not production ready.


## RELEASE-A

# Release A — continuation from Reference Dashboard
The Workspace Refinement archive named in the handover was not supplied.
Changes: independent resume/LinkedIn PDF overlay, local import errors and fresh draft save state; account-scoped browser favorites and filter; global draft/template search; browser notification history with unread counts, dismissal, manual save/create/export/duplicate events and new-template detection. Existing duplicate action retained. Scoped cream/navy CSS and search focus ring.
Tests: npm test 37/37 (34 existing, 3 source-wiring checks); TypeScript transpile syntax checks passed for changed TSX. Production build attempted, blocked by unavailable usable Next executable (next: Permission denied). No browser, database, GPU, real LinkedIn PDF or independent export runtime verification. Notifications/favorites are local, not server synchronized. Original template/runtime files unchanged. Original source collection remains separate in the supplied downloader ZIP.
Windows: extract archive, copy your existing .env.local, ensure original source dependencies are at the paths used by start-studio.cmd and related scripts, run npm install if needed, npm test, then start-studio.cmd network. Open http://localhost:3000. Run npm run build separately before deployment.


## RELEASE-B-PART1

# Gallery polish and preview reliability
- Compact accessible bookmark overlay replaces full-width star; original thumbnail colors retained.
- Manual native preview refresh uses latest data immediately, cancels pending debounce, and sends latest section on load. Keyboard skill comparison uses structural equality; network and keyboard messaging retains explicit target origin. Preview surround uses ivory.
- Character and Globe still reload on content edits; persistent updates and runtime startup optimization remain pending.
- 41 Node regression tests (including two source-wiring checks); production build blocked by missing Next executable. No browser or GPU verification.
- Start as before with start-studio.cmd network, existing .env.local and native source dependencies.


## RELEASE-B-PART2

Dashboard: scoped SVG contours, warm champagne/slate ambient gradients, subtle opacity animation with reduced-motion support. Original templates untouched.
Runtime: Windows start-studio.cmd network now starts the main app only. Authenticated same-origin API starts an allowlisted native runtime on demand, probes loopback, deduplicates startup, and reports errors. Use start-studio.cmd eager for previous eager startup. Native processes remain running once started; stop them separately if needed. Port probe is TCP readiness, not HTTP/render readiness. Windows spawning and browser interaction not verified in Linux. Persistent Character/Globe content updates remain pending. No measured performance claims. Tests: 44 regression tests, syntax transpilation; production build blocked by missing Next dependencies.


## RELEASE-B-PART3

# Prepared previews
Default Windows startup starts all four native services and warms their HTML and initial scripts in a separate process, without opening hidden 3D canvases. Explicit on-demand mode remains available. Manual preview refresh no longer resets runtime readiness. Dashboard contours are quieter.

Production experiment: install all dependencies in the main and native projects first (Keyboard uses pnpm). Run build-studio.cmd once, then start-studio.cmd production. This is local loopback production mode, not public hosting. Builds must succeed before use. Default start-studio.cmd network still uses development servers. Warming is best effort and does not guarantee browser cache or instant first render. Character/Globe content persistence, asset compression, browser prefetch, CDN deployment and measured scroll performance remain pending. No native template source files changed.

Tests: 47 Node regression tests; production build blocked by missing Next executable. Windows/browser/GPU not verified.


## RELEASE-B-PART4

# Preview synchronization update
- Keyboard and Network now announce listener readiness; the parent resends latest data and section only to the expected iframe and origin.
- Keyboard skills and motion edits no longer change iframe URL. Character and Globe still reload for content edits because their configuration is initialized at module load; no unsafe conversion attempted.
- Loopback preconnect hints prepare browser connections, not asset caches. Keyboard scroll ticker skips hidden documents; section navigation respects reduced motion in Keyboard and Network.
- Dashboard CSS, original models, textures and animation assets unchanged.
- 50 Node regression tests passed. Production build blocked by missing Next executable. Browser, GPU and latency measurements not performed.
- Use start-studio.cmd network as before. Copy your own .env.local; never distribute credentials.


## RELEASE-B-PART5

# Template polish and motion
Based on the supplied Preview Synchronization ZIP. Network hero validates LinkedIn hostname and opens profile in a new tab, otherwise uses Contact. Native Keyboard typography, contact layout and record contrast improved. Character hero wraps long names and roles; Character and Globe footer layouts refined. Developer OS reserves sidebar space. Static Orbit, Motionfolio, Bento Workspace, Minimal Terminal and 3D Keyboard receive optional one-shot viewport entry animations; Bento and Motionfolio have distinct motion. Keyboard adaptation skips rendering while hidden and disposes renderer on pagehide. No original model or texture replaced.

Tests: 54/54 node tests passed, including four new regression checks. Three modified TSX files transpiled without syntax diagnostics. Production build attempted: next executable missing. Browser, GPU and visual QA not performed. Character/Globe persistent data updates and browser asset caching remain pending; no claim of measured performance gains. Start with start-studio.cmd network after restoring .env.local and dependencies.


## RELEASE-B-PART6

# Template Atmosphere & Asset Cache
Baseline: FolioForge_Template_Polish_Update.zip.
- Distinct template-local palettes for Orbit, Motionfolio, Bento Workspace, 3D Keyboard and Minimal Terminal. Existing accent controls and original native models remain.
- Globe contact, education and certification sections use content-sized spacing; contact supports safe social links. Immersive Lab assembly scroll distance reduced; disabled motion removes its spacer.
- Local production static preview server supports asset MIME types, cache validators, HEAD and conditional 304 responses. HTML/JSON revalidate; other assets cache for one hour; hashed Next static assets retain immutable caching. This does not change Next/Vite development server caching.
- 58 automated tests passed, including a real HTTP cache test. Production build blocked: next executable unavailable. No live browser/GPU visual verification. Character/Globe persistent data updates remain pending.
- Start with start-studio.cmd network; production workflow remains build-studio.cmd then start-studio.cmd production after successful builds.


## SECURITY-FOUNDATION

# Security foundation release
Based on Template Atmosphere Cache. Motionfolio uses warm editorial neutrals and rust accents; 3D Keyboard uses graphite and restrained amber. Native templates untouched.

Bounded streaming JSON parsing for portfolio/profile/registration endpoints, 400 malformed JSON, 413 oversized bodies, recursive environment and key exclusions in native exports. Security headers: nosniff, DENY framing, referrer policy, HTTPS production HSTS. CSP is report-only intentionally until iframe, PDF and WebGL compatibility can be tested; frame denial is enforced separately. CSP still permits inline scripts and local preview origins in its candidate policy. No claim of production security.

62 node tests passed. Registry DNS failure prevented root lockfile generation; npm audit failed ENOLOCK. Build failed because Next executable is missing. Browser, actual archive export integration and hosted runtime verification pending. Rate limits, account lifecycle, hosting, concurrency, summary queries, media storage, licensing and refactoring remain pending. Run npm install --package-lock-only, npm ci, npm audit, npm run build on a connected machine. Do not deploy publicly yet.


## SIMPLIFIED-RELEASE

# Simplified local integration
Keep the previous working version. Copy your private .env.local into this folder. Stop old servers on 3000, 3016 and 3018, then run start-studio.cmd from CMD. The launcher starts both native runtimes and the main app. It uses the existing dependency folders in the original collection at the previously supplied Downloads path. Main app: http://localhost:3000. Select Original Globe or Original Character in the main gallery. No reference gallery is shown.

Original Globe uses original React/Three.js components and shaders with a basic content adapter. It reloads on edits; some original marketing text, assets and motion assumptions remain. The original contact backend, testimonials and services are omitted; email link replaces contact form. Original Character is unchanged. Other eight templates are unchanged. No new uploads or security upgrades. Not production-ready. Source exports use npm ci and npm run dev. Local runtime launch is Windows-specific. Full builds and GPU testing unavailable in authoring environment.


## UPDATE-AUTOSAVE

Autosave is enabled for existing drafts after the first explicit save. It waits 2.5 seconds after editing. Save failures are shown and require manual retry. Automatic updates checkpoint version history at most every five minutes; manual saves still checkpoint. This is not a multi-tab conflict-resolution system. Existing template runtimes are unchanged. Run start-studio.cmd network with your existing .env.local. Existing 22 regression tests passed; browser and MongoDB autosave integration not tested.


## UPDATE-CREDENTIALS

Certificate images: open Certifications, add a title and optionally upload JPG, PNG or WebP. The browser compresses images; projects and certificates share the existing 600,000-character encoded image budget. Credential verification links remain separate. PDF attachments are not supported in this release. Native Character and Globe now display certificate images; Keyboard and Network/Motion Grid reuse their existing image renderer. Preview synchronization now sends reverted values as well. Run start-studio.cmd network after copying your private .env.local. Tests: npm test. Full browser and database testing remain required.


## UPDATE-DESIGN

# Editorial Studio
Dashboard and editor visual refresh: ink and violet, warm peach resume panel, larger hero with existing template artwork, scoped button styles, responsive layout and reduced-motion support. Existing portfolio renderers and ZIP export are unchanged. Distribution uses tar.gz. Automated regression tests passed; full Next.js build and browser integration not verified.


## UPDATE-EXPORT-SETTINGS

Adds optional public HTTPS resume link, canonical URL and search indexing preference in Design. Resume links are included in static previews and exports, and native exports only. No file upload or hosting is provided. Indexing preference is not privacy protection. Export dialog includes production build guidance. No runtime or template animation changes. Full build and browser tests not performed.


## UPDATE-INTERACTION

# Interaction update
Profile first, outside pointer and Escape dismissal, scoped action styles. Globe project presentation recovers HTTP(S) links from legacy titles and descriptions. Resume import recognizes labeled project URLs. Existing animations untouched. 31 Node tests passed. Browser and full build not verified.


## UPDATE-LAYOUT

Layout and export update
- Character projects use adaptive cards, with horizontal scroll animation only when content fits a large viewport. The character model remains in the original scene.
- Education, skills and certificates have padded content panels. Project links are visible and open separately.
- Download ZIP opens a native modal with template-specific instructions and a confirmation button.
- Embedded preview viewport height matches the visible scaled frame, preventing clipped lower content.
- Existing automated tests pass; full builds and browser/GPU verification are not performed.


## UPDATE-MEDIA

# Media and resume update
Run start-studio.cmd network from this folder after copying your private .env.local from your working installation. Stop old servers first. No new npm packages are required by this update.
Project images: JPEG, PNG, WebP input up to 10 MB; browser converts to JPEG, maximum 90,000 encoded characters per image and 600,000 total. Images are embedded in portfolio data and exported with it. This is a bounded local-development approach, not a production object-storage service. Save changes to persist images. The resume review offers explicit private saving of structured suggestions (not the original document), reuse on new drafts, and deletion. Existing nonempty fields are preserved. Globe project cards no longer embed arbitrary external websites; links remain available.
Tests: 13 renderer/resume tests passed, including image markup and safe links for nine static templates. Native GPU rendering, MongoDB live persistence, full framework builds and speed measurements are not verified. Character and Globe still reload on edits; section synchronization is best effort. Production deployment and full alignment testing remain outstanding.


## UPDATE-PROFILE-DOCUMENTS

Run npm install in the main FolioForge folder before start-studio.cmd network. New browser-only dependencies: pdfjs-dist and mammoth. PDF supports selectable text, DOCX supports modern Word files, TXT supports plain text. No OCR, legacy DOC or AI service. Suggestions are deterministic and require review. Existing native runtimes remain localhost development servers; production hosting needs separate built runtimes and configured origins. Legal documents are development drafts. Full build and browser tests have not been performed. No secrets included.


## UPDATE-PUBLISH

Publishing preparation: optional SEO title and description in Design, illustrative search preview, Open Graph and Twitter text metadata in static and native source exports, personalized ZIP filename. Native metadata is written into the exported entry HTML or Next layout; it does not change the live native preview head. No hosting, social image or canonical URL is configured. Existing templates unchanged. 27 Node tests passed; full build and browser tests not run.


## UPDATE-RECOMMENDATIONS

# Resume-based template recommendations
Dashboard recommendations appear when a reviewed resume is saved. Starting a recommended template copies reviewed content into a new unsaved draft. Design settings also suggest templates based on current content. Rules are local and do not use AI or external APIs. Existing autosave and native runtimes are unchanged. 23 automated tests passed; full browser and production build not tested.


## UPDATE

# Native preview and original source catalog update

This is a partial update, not the completed V16. Existing nine customizable templates remain. The Original Character preview now uses a 1440px virtual desktop viewport scaled to the available space, and waits 1.2 seconds after edits before reloading. Mobile mode uses a 390px viewport; original mobile limitations remain. It does not yet preserve animation state across edits.

The original source collection section lists all 20 supplied folders. It is a local developer reference catalog, not a set of integrated customizable templates. One folder has no detected root license; other licenses and asset rights require review. Supported demos use your existing local source folders and dependencies, not bundled copies. No public deployment support is implied.

## Run on Windows
Copy .env.local privately from your working pilot. Stop the old main server. In this folder run npm install (only if main dependencies are missing), then npm run dev -- --port 3000. Keep the existing character server on 3016 running, or run start-character.cmd in another CMD window.

Optional original demos: in another CMD window run `node scripts/original-demo.mjs 01` (keyboard) or `node scripts/original-demo.mjs 02` (globe). Open the corresponding demo link in the catalog. Stop a demo with Ctrl+C. The launcher supports Next/Vite and static index.html projects; other projects require individual setup. Set FOLIO_ORIGINALS to the downloaded_portfolios directory if it differs from the default. Do not enter production secrets into original demo applications. Use local testing only.

## Verification
Existing renderer tests: 9 passed. TypeScript transpile syntax diagnostics: zero for modified UI files. Launcher syntax checked. Full Next build, actual GPU/iframe rendering, Windows launcher execution, and authentication regression tests not performed. No security dependency upgrades or new uploads implemented.


## WORKSPACE-REFINEMENT

# Workspace correction release
Based on the supplied Reference Dashboard through the locally generated Release A patch; the missing historical Workspace Refinement archive was not used. No additional roadmap features were added in this pass. Release A favorites/search remain present. Added scoped palette corrections, import busy/empty guards and local save errors, notification deduplication and readiness on first manual save. 39 tests passed; TSX syntax diagnostics zero. Production build blocked: Next executable not installed. Browser, real LinkedIn PDF, MongoDB and GPU tests pending. See RELEASE-A.md for startup and prior changes.

## Stage 5 - Maintainability (partial)

- Extracted unchanged renderer CSS, scene source and license constants into `server/render-assets.mjs`.
- Extracted the studio HTTP client into `app/studio-api.mjs` with TypeScript declarations.
- Added executable mocked HTTP client tests for revision forwarding, conflicts and non-JSON errors.
- Consolidated historical notes without deleting their contents.
- Tests: 76 passed. Production build attempted: `next` executable missing.
- Account deletion, Google reauthentication, full API/database integration tests, Prettier formatting and further component decomposition remain pending. Account deletion must address concurrent writes and session revocation before release.

## Stage 6 — API and export hardening
- Explicit export traversal excludes nested credentials, build directories and symbolic links.
- Shared exact JSON media-type and origin checks; reject extra API path segments.
- Four executable tests; 80/80 passed. Production build blocked: Next.js not installed. Account deletion, live integration tests and editor decomposition remain pending.

## Final consolidation candidate
Added account deletion UI/API, password or recent OAuth authentication policy, transactional private data cleanup and mutation fencing, partial enforced CSP, and a third-party license inventory. Requires live replica-set testing. Dependency installation, lockfile and audit blocked by npm DNS; production build blocked by missing Next executable.

## Interface polish
- Shared drag/drop resume and LinkedIn upload, file type labels, character count and compact editor fields.
- Legal Hub modal with section navigation, updated draft privacy wording, compact notification controls and keyboard-accessible dashboard logo.
- Existing tests updated for the extracted uploader; added three source-wiring checks. Browser click-through and visual verification remain pending; production build blocked by missing Next.js executable.

## Workspace layout refinement
- Desktop editor, navigation and preview now have independent bounded scrolling; editor actions remain visible. Narrow or short screens retain document scrolling.
- Restored restrained entry cards, navy navigation and compact attachment controls. Issuer fields are multiline to avoid hiding imported text.
- Native preview host participates in workspace sizing; no native scene assets or exported templates changed.
- 88 regression tests passed (two new source-wiring checks); TSX syntax passed. Production build unavailable (Next.js missing); browser audit and deployment checks remain pending.

## Final preview refinement
- Compact preview toolbar and external preview link; near-full viewport expanded mode; desktop left alignment and centered mobile simulation.
- Preview refresh no longer adds an undo entry; static preview loading feedback is local rather than a persistent global message; Escape closes expanded preview.
- 91 automated tests passed (including three source checks). Production build blocked by missing Next.js; offline lockfile generation blocked by missing npm cache. Live browser, database, hosted runtime and licensing verification remain outstanding. No claim of production certification.

## Production hardening follow-up
Added environment example, startup proxy warning and rejection of unknown IP rate-limit requests in public production, duplicate registration response normalization, saved resume deletion confirmation, cross-platform eager local launcher, typecheck command and current README. 94 regression tests passed; npm registry DNS prevented lockfile generation, audit, build and dependency-backed typecheck. CSP nonce enforcement, complete enumeration resistance (including timing and local auto-login), formatting, modularization and live browser/database tests remain open.

## Dependency remediation baseline
Preserved supplied root lockfile; separated Windows symlink permission-dependent test from other export checks. 95 tests passed on Linux. Registry DNS blocked dependency upgrades; see DEPENDENCY-REMEDIATION.md.

## Build diagnostics follow-up
Preserved user-supplied Mongoose 9.13.6 manifest and MongoDB 7.9.1 lockfile. Adjusted render-time ref writes, effect scheduling, internal account links and explicit types in reported files. No template assets changed. Registry DNS and missing npm cache prevent dependency-backed lint/typecheck/build and further upgrades. These are targeted source fixes, not verified lint clearance.

## Build diagnostics follow-up
Fixed legal page navigation, moved readiness checks before save handler, and imported global CSS through the root layout. The legacy dynamic editor Data type retains a single documented lint exception; the HTTP client accepts unknown payloads. 97 dependency-light tests passed on Linux; full lint/build and remaining dependency upgrades are unverified (registry DNS unavailable). Mongoose and lockfile preserved.

## Export and import workflow repair
- Migrated the server ZIP export route to Archiver 8's named `ZipArchive` API.
- Treat archive warnings/errors as failed exports and reject empty ZIP output.
- Resume and LinkedIn uploads now prepare text only; structured extraction waits for an explicit user click.
- Saving reviewed resume suggestions now checks the HTTP response and closes the importer only after a successful save.
- Added template selection before creating an editable draft from reviewed resume data.
- Preserved the user's upgraded dependency manifest and lockfile (Next.js 16.5.3, Mongoose 9.13.6, Zod 4.6.7, Archiver 8.0.0 and the minimatch overrides).


## Export and import production fix follow-up
- Corrected Archiver 8 named `ZipArchive` usage and typed its fluent API with a self-referential interface type rather than illegal `this` return types in a type literal.
- Resume and LinkedIn file uploads now wait for explicit extraction; successful resume save closes the importer; editable draft flow includes template choice.
- Full production build and live ZIP response still require verification on the project environment.


## Character layering and transient status notifications
- Kept the Original Character's fixed hero animation, but layered the opaque Work section above it so the character no longer obscures project cards.
- Bottom status toasts now auto-dismiss after 2.5 seconds for routine confirmations and 5 seconds for errors.

## Private beta authentication
- Explicit FF_REQUIRE_EMAIL_VERIFICATION=false now works in production; unset retains the production verification default.
- Recovery links are conditional on mail configuration. Google and credential identities remain separate.
- Replaced deprecated Mongoose update return options. Trusted proxy checks and rate limits unchanged.
