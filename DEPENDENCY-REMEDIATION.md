# Dependency remediation — not cleared for public deployment

The supplied audit reports 10 findings (2 critical, 2 high, 6 moderate). The original working dependency manifest and user-generated lockfile are preserved. Registry DNS failed here; no dependency upgrades have been verified or applied.

In a separate working copy, with Node 24 and registry access, attempt one upgrade at a time, inspecting package release notes and running typecheck, tests and build after each:

- `npm install --save-exact mongoose@9.13.6` — verify MongoDB driver resolves outside all reported vulnerable ranges (stable 7.9.0 or later), test database operations, sessions and transactions.
- `npm install --save-exact zod@4.6.7` — verify validation/defaults and malformed/oversized input handling.
- `npm install --save-exact archiver@8.0.0` — verify import/API and actual ZIP generation, nested secret exclusion and native export execution.
- `npm install --save-exact next@16.5.3` — verify Next.js migration requirements, authentication, build configuration and previews. If necessary evaluate webpack build mode rather than default Turbopack.

These are audit-proposed versions, not independently verified registry releases. Stop on failure; do not force dependency resolution. After each upgrade run `npm run typecheck`, `npm test`, `npm run build`, and `npm audit --omit=dev`. Keep the regenerated lockfile. Test native runtimes separately. Do not publish until critical/high findings are resolved and integration checks pass.

Windows test: nested secrets/path assertions now run separately from the symlink fixture. Only the symlink test is explicitly skipped on Windows permission errors; enable Developer Mode to exercise it. Linux test run: 95 passed, zero skipped.

Latest follow-up: Mongoose 9.13.6 and MongoDB 7.9.1 are now retained from the user's updated lockfile. User reported 8 remaining findings after that upgrade. Run npm ci, npm run typecheck, npm test and npm run build first. If successful, attempt Zod upgrade next, then repeat checks. Live database tests remain necessary. Do not force upgrades.
