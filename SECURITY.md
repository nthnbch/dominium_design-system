# Security policy

Report vulnerabilities privately through GitHub: **Security → Report a vulnerability** on this repository. Please do not open a public issue.

- Acknowledgement within 8 days, fix released with a note in `CHANGELOG.md`.
- In scope: the documentation site (CSP, headers, scripts), the build scripts, the icon generator, and the security guidance in `docs/app-principles.md`.

Design commitments: no telemetry, no third-party requests at runtime, strict Content-Security-Policy on every page, build-time-only npm dependencies, Android release keys never committed (`keystore.properties` is git-ignored in every app).
