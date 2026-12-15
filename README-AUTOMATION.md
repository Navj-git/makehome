# MakeHome automation

## Daily use (no GitHub or Cloudflare work)
1. Open the MakeHome admin page.
2. Add/edit products, prices, descriptions, and images.
3. Save the catalogue draft.
4. Use Publish catalogue to send the catalogue to the existing protected Worker API.
5. Check the live storefront.

Catalogue publishing is a data operation. It does not change website code or trigger a code deployment.

## Website code changes
1. ChatGPT or Claude works on a feature branch, never directly on main.
2. Open a pull request to main.
3. GitHub Actions runs syntax checks and catalogue/site smoke tests.
4. Review the preview/diff and approve the pull request.
5. Merge only after approval and passing checks.

## Production deployment
Production deployment is deliberately separate and manual:
- Select GitHub Actions -> MakeHome production deploy -> Run workflow.
- Select branch main.
- Type DEPLOY exactly.
- The job re-runs tests, then waits for any approval configured on GitHub Environment production, and deploys using Cloudflare credentials stored as GitHub secrets.

## One-time account setup still required
The repository files cannot create account secrets or enforce GitHub branch/environment rules by themselves.
1. Add GitHub Actions secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. The API token should have only the Cloudflare Workers Scripts deployment permissions needed for this Worker and its account.
2. Configure GitHub Environment production with required reviewers if the repository/account plan supports it.
3. In repository branch rules for main, require the Validate website and catalogue check and disallow direct pushes where available.
4. Install/authorize Claude's GitHub integration on this repository separately. ChatGPT GitHub access is provided by its connected GitHub integration.

Do not put secrets in source files or chat messages. Never paste Cloudflare tokens into website code.
