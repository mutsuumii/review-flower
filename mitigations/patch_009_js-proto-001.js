# Prototype pollution
# CWE-1321 | Severity: HIGH
# File: flower/static/js/bootstrap.bundle.min.js line 6

**Risk:** Prototype mutation through user input affects all objects in the process.

**Fix:** Use Object.create(null) for maps. Validate keys reject __proto__ and constructor.
