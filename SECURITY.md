# Security review – Mindlessly

**Review date:** 2027-01-02  
**Reviewed revision:** `ea5879ba3a7f74e51817f674b8b8f5fbcde50b7c`

This document records security observations from a static repository review. It is not a penetration-test report or a security certification.

## Current findings

| ID | Severity | Finding | Status |
| --- | --- | --- | --- |
| S1 | Medium | Local OCR request body / process controls; slow-body read timeout remains | Partially mitigated (20 MiB, concurrency 2, 90 s process timeout; socket read timeout outstanding) |
| S2 | Medium | Backup import total-size, file-count and aggregate decoded-size controls | Mitigated (140 MiB JSON, 1,000 files, 40 MiB each, 100 MiB aggregate; sequential staging) |
| S3 | Medium | No explicit Content Security Policy or centralized security headers | Open |
| S4 | Low–Medium | User-supplied external media URLs can trigger third-party requests | Product behavior; improve transparency |
| S5 | Low–Medium | GitHub Actions and runtime-installed Python packages are not all pinned immutably | Open |
| S6 | Review item | Many dynamic HTML sinks; reviewed examples escape user text, but a complete source-to-sink audit is outstanding | Ongoing |

See [APP_AUDIT.md](APP_AUDIT.md) for evidence, impact and recommended remediation.

## Safe use today

- Keep the Python development server on its default loopback binding. Do not expose port 8765 to a LAN or the public internet.
- Process only trusted files with the local OCR endpoint.
- Keep exported backups private. They may contain original documents, personal notes and learning history.
- Do not commit real backups, personal study documents, API tokens or other secrets.
- Remember that external covers, audio, video and source links can contact third-party hosts when loaded.
- The standalone app stores data in the browser profile; anyone with access to that profile or an exported backup may be able to access its contents.

## Reporting a vulnerability

Do not publish exploit details, private backups or personal data in a public issue. Use GitHub's private vulnerability reporting feature for this repository if it is enabled. Otherwise contact the repository maintainer privately and include the affected file, impact and a minimal reproduction that contains no personal data.

## Remediation order

1. Add a socket read timeout to the OCR endpoint to protect against very slow local request bodies.
2. Audit every dynamic HTML sink and add XSS regression tests.
3. Pin GitHub Actions to full commit SHAs and reduce workflow permissions.
4. Introduce CSP in report-only mode, then enforce it after inline scripts/styles are addressed.
5. Delay external media requests until the user chooses to load them.
