# SSO

Login is mobile OTP only. Successful verify sets:

- `access_token` (15m, httpOnly, Secure in prod, SameSite=Lax)
- `refresh_token` (30d, rotating)

`COOKIE_DOMAIN=.wareguruji.com` in production so `wareguruji.com`, `api.`, `erp.`, and `learn.` share the session.

`GET /auth/sso/session` returns the current user for subdomain apps. No passwords; no separate IdP required for phase 1.
