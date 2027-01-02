# MakeHome production backup and rollback

## How backups are created

Run **MakeHome production deploy** from GitHub Actions on the `main` branch and enter `DEPLOY` only after approving the release.

When the Cloudflare deployment succeeds, the workflow creates an immutable Git tag in this format:

`production-<run-number>-<short-commit-sha>`

The tag points to the exact source commit that was deployed. Failed deployments do not create a backup tag.

## How to roll back

1. Open the repository's **Actions** tab.
2. Select **MakeHome rollback to previous release**.
3. Select **Run workflow** on the `main` branch.
4. Enter the exact `production-...` tag for the last known-good release.
5. Enter `ROLLBACK` and run the workflow.
6. The workflow checks out that tagged commit, runs the syntax and smoke tests, then deploys it to Cloudflare.

Do not choose a tag just because it is the newest. Choose the last release that you know was working.

## Important database warning

This rollback restores Worker and website code only. It does not undo D1 data changes, restore deleted records, or reverse database migrations. Back up D1 and plan schema changes separately before any release that changes the database.
