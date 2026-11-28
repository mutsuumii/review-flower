# DOM XSS via innerHTML
# CWE-79 | Severity: HIGH
# File: flower/static/js/bootstrap.bundle.min.js line 6

**Risk:** Setting innerHTML with user data allows script injection in other users' browsers.

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
