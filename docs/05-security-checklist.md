# 05 - Security Checklist

Use this checklist while coding.

## Authentication Security

- Store passwords with `argon2id` or `bcrypt` (cost >= 12)
- Never store plain-text passwords
- Enforce strong password policy
- Email verification required before sensitive actions
- Reset tokens must be single-use and short-lived

## Session and Token Security

- Prefer HttpOnly, Secure, SameSite cookies for sessions
- Rotate refresh/session tokens on login and password reset
- Invalidate all sessions after password change
- Do not expose JWT secrets in client code

## Authorization

- Enforce role checks server-side on every admin route
- Never trust role or user IDs from client input
- Verify product ownership where required

## Input and API Security

- Validate every request body/query/params with schema validation
- Sanitize output rendered into HTML
- Enforce API rate limits per IP/user
- Return generic auth error messages (avoid user enumeration)

## Web Security Headers

- Content-Security-Policy (strict)
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY or SAMEORIGIN
- Referrer-Policy: strict-origin-when-cross-origin
- HSTS on production HTTPS

## Checkout and Payments

- Use payment provider sandbox for learning first
- Verify payment status server-side only
- Store only payment metadata, never raw card details

## Database Security

- Use least-privilege DB user
- Parameterized queries only (ORM helps)
- Backup policy + restore test
- Encrypt DB connection in transit (TLS)

## Operational Security

- Keep secrets in environment variables only
- Rotate secrets on a schedule
- Enable dependency scanning in GitHub
- Patch dependencies regularly

## Security Testing You Should Add

- Auth tests: failed login lock/rate-limit behavior
- Authorization tests: customer blocked from admin APIs
- Input tests: invalid payloads rejected
- Session tests: cookie flags and session invalidation
