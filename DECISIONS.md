# Decisions

## First implementation boundary

The initial release focuses on usable public learning and a read-only public API. Guest progress is local-only because there is no account system or persistent user database yet. This keeps learning open without suggesting progress sync or account security that does not exist.

## Content and taxonomy

All 30 topics are catalog records. Only introductory, general defensive learning content is present; the catalog does not claim the full collection is researched. Examples use invented, generic wording and never request credentials.

## Database

PostgreSQL is defined in Compose but is not connected to API runtime. Database models and migrations should be introduced together with a persistence design and tests in the next phase.
