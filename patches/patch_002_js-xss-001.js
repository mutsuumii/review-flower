# DOM XSS via innerHTML
# CWE-79 | Severity: HIGH
# File: flower/static/js/datatables-1.13.4.min.js line 16

**Risk:** Setting innerHTML with user data allows script injection in other users' browsers.

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
