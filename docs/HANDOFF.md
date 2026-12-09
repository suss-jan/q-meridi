# Grok -> owner -> GitHub
Grok builds in its local execution environment and provides an owner-accessible preview. No GitHub integration required on Grok's side. If the remote preview is unavailable, deliver local run commands and actual screenshots instead. No public deployment without explicit approval.

At each checkpoint export q-meridi-vX.Y.Z.zip with editable source, dependency manifests/lockfile, assets, fixture data or approved redistribution-safe data, schemas/migrations, documentation, tests, screenshots, logs, CHANGELOG and manifest (versions, checksums, run commands, known issues). Exclude node_modules, caches, credentials, private files and unlicensed data. Preserve previous snapshots. Report implemented vs mocked vs planned. Review ZIP for security, dependencies, data provenance and scope; import into dedicated Git branch, not main.

This foundation is a reference implementation, not a requirement that Grok discard working code. Reconcile differences by component and document deviations; keep the best verified implementation. No data providers/CMS/backend account needed to review the initial UI.
