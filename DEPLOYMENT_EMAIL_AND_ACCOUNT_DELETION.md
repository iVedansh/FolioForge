# FolioForge email, account deletion, and deployment setup

## Fix included in this release

The status auto-dismiss effect is now declared after the `status` state hook in
`app/studio.tsx`. Previously, the effect read `status` before its `useState`
declaration, causing the browser error:

`ReferenceError: Cannot access 'status' before initialization`

This is a JavaScript temporal-dead-zone error, not a MongoDB, email, or Vercel issue.

## Email: current implementation uses Resend

The current source in `server/account.ts` calls the Resend HTTP API. It does
not currently read `EMAIL_USER`, `EMAIL_PASS`, `CLIENT_URL`, Nodemailer SMTP,
or Brevo SMTP variables. Do not add those screenshot variables expecting them
to work without changing the mail adapter.

1. Create a Resend account.
2. Verify a sending domain and publish the DNS records Resend provides.
3. Create an API key.
4. In Vercel > Project > Settings > Environment Variables, add:

   - `FF_RESEND_API_KEY` = your Resend API key
   - `FF_MAIL_FROM` = `FolioForge <no-reply@your-verified-domain>`
   - `FF_REQUIRE_EMAIL_VERIFICATION` = `true`
   - `NEXTAUTH_URL` = your exact HTTPS deployment URL
   - `NEXTAUTH_SECRET` = a long random secret
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `FF_TRUSTED_IP_HEADER` = `x-real-ip` (only if your Vercel proxy supplies and
     overwrites this header; otherwise use the single-IP header documented by
     your hosting proxy)

5. Apply variables to Production (and Preview if you test there), then redeploy.
6. Test Forgot password with an account you control. The endpoint intentionally
   returns a generic response to avoid revealing whether an email is registered.

`FF_REQUIRE_EMAIL_VERIFICATION=true` also requires new email/password accounts
to verify their address before login. It is not required merely to enable
password reset if you intentionally want verification disabled.

Do not commit API keys or put them in `NEXT_PUBLIC_*` variables.

## Brevo alternative

Brevo is not wired into this source version. To use it, the application needs
a mail-provider adapter using Brevo's transactional email API or SMTP settings.
The screenshot's `EMAIL_USER` / `EMAIL_PASS` variables will not be used by the
current Resend-only implementation. Keep Resend for now unless you explicitly
want a Brevo integration added and tested.

## Account deletion

The `/account-delete` page and `/api/account-delete` endpoint already exist.

For local development, add this to `.env.local`:

`FF_ENABLE_ACCOUNT_DELETION=true`

Restart the development server after editing environment variables.

In production the endpoint is enabled by the current route logic, but deletion
uses a MongoDB transaction. Use MongoDB Atlas or another replica-set database;
a standalone local MongoDB server will not support the transaction.

To delete:
1. Sign in.
2. Open the profile menu > Delete account.
3. For an email/password account, enter the current password.
4. For Google, use Sign in again with Google.
5. Type `DELETE` exactly and confirm.

The operation removes the account's portfolios and profile/resume data and
records a deletion tombstone. Download any portfolio ZIPs first. If it fails,
read the HTTP error shown on the page; do not repeatedly retry a failed
transaction.

## MongoDB network access

Avoid allowing `0.0.0.0/0` unless your hosting provider requires broad outbound
IP access and you understand the exposure. Prefer a static outbound IP or
private networking and restrict Atlas Network Access accordingly. If broad
egress access is unavoidable, use a dedicated least-privilege database user,
a strong secret, TLS, and regular credential rotation.

## Final verification

Run in the project folder:

```cmd
npm ci
npm run typecheck
npm test
npm run build
```

Then test:
- Forgot-password email delivery and token expiry.
- Email verification if enabled.
- Account deletion with both credentials and Google sign-in, using a replica-set DB.
- Normal and native 3D ZIP exports.
