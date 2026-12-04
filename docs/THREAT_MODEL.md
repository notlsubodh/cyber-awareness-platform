# Initial threat model

## Scope

Current scope is a public education site with anonymous read-only API routes and browser-local progress.

## Main risks

- Learners may mistake a fictional example for real advice: label simulations and provide context.
- Local browser storage may be visible to another person using the same device: explain local-only storage and avoid sensitive data.
- API input may be abused: bound query length, expose only GET routes, and keep CORS origin narrow.
- Future accounts could expose private learning data if authorization is missing: user-scoped access checks are required before account features launch.

No authentication, database or production deployment is currently in scope.
