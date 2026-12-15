# MakeHome project instructions

## Project shape
- Static storefront: index.html, about.html, contact.html, style.css, app.js, config.js.
- Admin catalogue editor: admin.html.
- Cloudflare Worker/API: worker.js.
- Cloudflare D1 schema: migrations/.
- Static fallback catalogue: products.json.
- Deployment config: wrangler.jsonc.

## Safety rules
- Never push website code directly to main. Work only on feature branches and open a pull request to main.
- Never merge or deploy production without the owner's explicit approval.
- Keep product catalogue edits separate from website code changes. The admin panel publishes product data through POST /api/publish; do not update products.json for routine price changes.
- Never expose ADMIN_TOKEN, Cloudflare API tokens, or credentials in source code, browser JavaScript, logs, or commits.
- Do not change D1 database IDs, bindings, migration history, production domain, or existing product data without explicit approval.
- Keep the stack lightweight and free-tier-friendly. Avoid adding frameworks, paid services, build systems, or dependencies without a clear need.
- Preserve mobile-first usability and existing URLs.
- Optimize product images and do not introduce R2 dependency unless explicitly approved.

## Before every pull request
- Run node scripts/smoke-test.mjs.
- Run node --check app.js, node --check config.js, and node --check worker.js.
- Review the diff for accidental secrets, destructive database operations, and unrelated changes.
- Summarize what changed, tests run, risks, and any required one-time account action.

## Deployment
- GitHub Actions CI validates pull requests.
- Production deployment is a separate manual workflow, restricted to main.
- Production workflow uses GitHub Environment "production" and Cloudflare credentials stored only as repository/environment secrets.
- Never deploy from a feature branch.
