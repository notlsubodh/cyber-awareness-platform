# Deployment preparation

This project is not production-ready. For local development, use the instructions in the root README and keep `.env` out of source control. The Compose database password is local-only. A deployment should add TLS termination, a managed secret store, database backups, migration/rollback procedures, monitored health checks and a reviewed privacy policy before handling learner accounts.
