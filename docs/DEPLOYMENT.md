# Vercel deployment — foundation preview

Connect the existing Vercel project to suss-jan/q-meridi. Do not create another project. Configure the root directory as the repository root, framework Astro and Node.js 22.x (22.16+). Keep the production branch as main. Enable automatic exposure of system environment variables so VERCEL_ENV is available at build time.

The root vercel.json controls the install, build and output settings. It installs with npm (npm ci once a lockfile exists), then for preview deployments runs fixture tests, Astro type checking and the static build. Output is dist/. A missing or non-preview VERCEL_ENV fails closed via build:production. Git-triggered main deployment is disabled by this configuration once it is present on main. The current main branch remains untouched. The noindex response header is not an access-control mechanism; retain Vercel Deployment Protection for private review where available.

Review the latest commit's preview deployment in Vercel and the linked pull request. Verify the install/build log, all five routes, layout modes, search, inspector, keyboard interaction and mobile/desktop rendering. Record results and generate a lockfile before treating builds as reproducible. No environment secrets or database needed for the fixture-only stage.

Do not promote preview deployments to production. Enable production only after approved verified data, a reviewed publication gate, testing and explicit owner approval. No hosting migration, paid service, domain or live-data provider is required at this point.

References: https://vercel.com/docs/project-configuration/vercel-json and https://vercel.com/docs/environment-variables/system-environment-variables

Status: repository configuration committed; actual Vercel project settings, deployment protection and build result require verification in the linked Vercel account.
