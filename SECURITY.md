# Security notes

- Educational examples are fictional; the app does not collect passwords, one-time codes, or payment data.
- The API currently exposes read-only public catalog and health routes only.
- CORS permits the configured frontend origin and GET requests only.
- No secrets were found in the empty scaffold. `.env` files are ignored; `.env.example` contains placeholders.
- Do not expose the Compose development password on a public network. Change it before any shared deployment.
- Authentication, authorization, data retention, incident response and production hardening remain unimplemented.
