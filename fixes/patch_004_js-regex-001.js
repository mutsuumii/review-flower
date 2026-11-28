# ReDoS via backtracking regex
# CWE-1333 | Severity: MEDIUM
# File: flower/static/js/datatables-1.13.4.min.js line 16

**Risk:** User-controlled regex can cause catastrophic backtracking, stalling the event loop.

**Fix:** Never build regex from user input. If needed, limit input length and use safe-regex library.
