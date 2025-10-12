# Dependency Audit — 2025-10-01

This report covers all discovered package managers in the repository and summarizes known vulnerabilities and available updates. Majors are batched/skipped by default; brief breaking-change notes are included for awareness.

Scopes covered:
- backend (npm)
- frontend (npm)

Manifests scanned (repo-wide):
- backend/package.json
- backend/package-lock.json
- frontend/package.json
- frontend/package-lock.json
- No yarn.lock, pnpm-lock.yaml, requirements.txt, pyproject.toml, Pipfile, poetry.lock, Gemfile, Gemfile.lock, go.mod, Cargo.toml, composer.json, packages.config, Package.swift, or *.csproj files found.

No other package managers or manifests (pip/Poetry, Ruby/Bundler, Go, Rust, etc.) were found.

## Summary
- Vulnerabilities found: 0 (backend: 0, frontend: 0)
- Outdated dependencies found: patch/minor updates available in both projects; multiple majors available in backend. See details below.

---

## backend (npm)
Location: ./backend

### Vulnerability audit
- Tool: npm audit
- Result: No vulnerabilities found.

### Update availability
Legend: current → wanted (latest) [type]
- bcryptjs: 2.4.3 → 2.4.3 (3.0.2) [major available]
- cloudinary: 1.41.3 → 1.41.3 (2.7.0) [major available]
- dotenv: 16.6.1 → 16.6.1 (17.2.3) [major available]
- express: 4.21.2 → 4.21.2 (5.1.0) [major available]
- express-rate-limit: 7.5.1 → 7.5.1 (8.1.0) [major available]
- helmet: 7.2.0 → 7.2.0 (8.1.0) [major available]
- jest (dev): 29.7.0 → 29.7.0 (30.2.0) [major available]
- multer: 1.4.5-lts.2 → 1.4.5-lts.2 (2.0.2) [major available]
- nodemailer: 6.10.1 → 6.10.1 (7.0.6) [major available]
- supertest (dev): 6.3.4 → 6.3.4 (7.1.4) [major available]

Patch/minor updates: none listed by npm (all listed deltas are majors from current constraints).

### Notes on major breaking changes (skipped/batched)
- express 5.x: Router and middleware updates, async error handling differences, some deprecated APIs removed. App and tests likely need updates to error handlers and middleware signatures.
- helmet 8.x: Configuration keys changed/removed; defaults may differ. Security headers config likely needs revisiting.
- express-rate-limit 8.x: Options and import style adjustments; middleware usage may change.
- multer 2.x: API changes around storage engines and typings; potential breaking changes in field handling.
- dotenv 17.x: ESM-related changes and Node engine constraints; loading semantics may differ.
- cloudinary 2.x: New SDK surface; initialization and upload API updates.
- nodemailer 7.x: Transport defaults and security constraints tightened; OAuth2 and TLS options may require changes.
- bcryptjs 3.x: Hashing function defaults or TypeScript definitions may have breaking changes.
- jest 30.x: Default test environment and config changes; ESM support and transformers may require updates.
- supertest 7.x: TypeScript and fetch-agent changes; may need import adjustments.

Recommendation: batch these majors into planned upgrades with explicit migration testing rather than ad‑hoc upgrades.

---

## frontend (npm)
Location: ./frontend

### Vulnerability audit
- Tool: npm audit
- Result: No vulnerabilities found.

### Update availability
Legend: current → wanted (latest) [type]
- react: 19.1.0 → 19.1.0 (19.1.1) [patch]
- react-dom: 19.1.0 → 19.1.0 (19.1.1) [patch]
- @tailwindcss/postcss (dev): 4.1.13 → 4.1.14 (4.1.14) [patch]
- tailwindcss (dev): 4.1.13 → 4.1.14 (4.1.14) [patch]

Other dependencies (e.g., next, eslint, eslint-config-next, @eslint/eslintrc) are currently at the latest versions within their specified ranges per npm outdated.

### Notes on majors
- None suggested by npm for the frontend at this time.

---

## Next steps
1) Approve applying patch/minor updates where available (frontend: react, react-dom, tailwindcss, @tailwindcss/postcss). Backend currently has only majors suggested; no patch/minors reported by npm outdated.
2) After approval, I will:
   - Update the selected dependencies.
   - Run tests (backend has a Jest test script; frontend has no tests configured).
   - Verify build and dev server start for both apps.
   - Update this report with the results and any remaining actions.

If you prefer, we can also pin current majors and open a tracked task to plan those migrations with estimates.
