# Website Operations & Recovery

## Current service profile

- Application type: static HTML, CSS and browser-side JavaScript.
- Source of truth: the `main` branch in this repository.
- Runtime data: none. The website has no database, customer accounts, payment processing or server-side secrets.
- Automated checks: `node scripts/check-site.mjs`, run by the GitHub Actions workflow `Website Quality Gate`.
- Hosting status: the repository was connected to a Cloudflare Worker project during setup. A Cloudflare Pages deployment has **not** been verified. Do not describe the site as live on Pages until a `.pages.dev` URL is opened and the expected site is confirmed.

## Release gate

1. Make changes on a feature branch.
2. Open a pull request to `main`.
3. Require the Website Quality Gate to pass.
4. Review the diff for unexpected files, secrets, external dependencies and changes outside the approved scope.
5. Obtain founder approval before merging changes that may reach production.
6. After deployment, open the public URL and verify the home page, language switch, mobile navigation, section links and contact link.
7. Record the deployed commit and deployment URL.

A passing source check does not prove that the hosting platform deployed the site correctly.

## Incident response

### 1. Confirm and classify

- Record the affected URL, time, browser/device and visible error.
- Check whether the failure affects the entire site or one feature.
- Check the latest GitHub Actions run and the hosting platform's deployment status.
- Do not delete the project, change DNS, rotate credentials or create a replacement project as a first response.

### 2. Restore service

- If the incident began immediately after a deployment, identify the last known-good deployment/commit.
- Prefer the hosting platform's rollback to that known-good deployment when available.
- If rollback is unavailable, prepare a revert on a new Git branch and review it through a pull request.
- Do not overwrite `main` directly or force-push history.
- Verify the public URL after recovery.

### 3. Diagnose and prevent recurrence

- Preserve the failing commit SHA, deployment identifier and relevant error message.
- Reproduce the issue before changing code.
- Add a regression check for the failure where practical.
- Run the quality gate and obtain approval before the production fix is released.

## Data recovery

The current website is static and stores no customer records. Recovery is therefore source/deployment recovery, not database restoration. If a database, customer portal, form submissions or paid subscriptions are added later, they must not launch until automated backups, retention, restore testing, access controls and an incident owner are implemented and tested.

## Security rules

- Never commit API keys, passwords, payment credentials or customer personal data.
- Keep production secrets in server-side secret storage only, if a backend is introduced.
- Use least-privilege workflow permissions.
- Require founder approval for production releases, destructive changes, customer communications and spending.
- Do not claim uptime monitoring, automated repair, backups or subscription billing until those capabilities are implemented and verified.
