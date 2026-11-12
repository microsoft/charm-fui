---
---

Override vulnerable development dependencies to basic-ftp 5.2.1 and shell-quote
1.11.0, addressing GHSA-5rq4-664w-9x2c and GHSA-w7jw-789q-3m8p without changing
runtime dependencies or component code.

These versions also avoid GHSA-chqc-8p9q-pq6q and GHSA-pqg4-j6r4-53mv, which
affect the original advisories' first patched releases (5.2.0 and 1.8.4).
Other existing high-severity dependency advisories remain outside this
critical-only remediation.
