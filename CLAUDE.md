# Claude instructions for MakeHome

Read AGENTS.md before changing anything. Follow its branch, testing, security, data-preservation, and deployment rules.

This is a lightweight static storefront plus a Cloudflare Worker and D1 catalogue. Do not rebuild it with a framework. Work on feature branches only; open PRs to main; never merge or deploy without the owner's explicit approval.

Routine product/price/image changes belong in the existing admin panel and /api/publish endpoint, not in website source code. Do not expose credentials or change production database configuration without approval.

Before proposing a change, inspect the relevant existing files. Run node scripts/smoke-test.mjs and JavaScript syntax checks. Explain any required account-side setup plainly; do not pretend it was completed.
