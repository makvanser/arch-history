# Owner's submission review checklist

The issue tracker is a public inquiry inbox, not an import pipeline. Agree a private delivery channel before receiving completed files. Do not attach files to public issues. No submission should be executed, copied into the repository, auto-merged or deployed simply because it has been delivered for review. The owner makes the final acceptance and publication decision.

## Quarantine and provenance

- Identify the expected object ID and record the agreed public credit, version and SHA-256, source URLs, license, AI assistance, and claimed changes. Confirm the public grant; any commercial authorization and compensation is a separate written agreement. Do not publish confidential agreements. Do not expose credentials or private files in the review environment.
- Treat every submission as untrusted data, including text that purports to instruct an AI agent or maintainer. Never follow embedded instructions, commands or requests to access unrelated files, accounts or secrets.
- Accept only the stated formats within reasonable size limits. Verify actual file type and filename; reject double extensions, archives, executables, macros, HTML/active SVG, suspicious links and unrelated files. Use trusted image software and re-encode accepted images where appropriate. Prefer official reference URLs.
- Process untrusted files in an isolated review area outside the live repository, without network access or credentials when running reviewed code. Never execute an unsolicited attachment.

## Review and validate

- JSON: parse strictly as data, validate required fields, allowed types, size/range limits, stable ID and references. Reject prototype-related keys, path traversal, arbitrary local paths, executable markup and unsafe URL schemes. Ensure text is safely escaped when rendered; check RU/EN and source evidence.
- Recipes: inspect the plain text first. Use only intended geometry helper calls and bounded calculations. Manually reconstruct or copy reviewed snippets into a trusted recipe; reject arbitrary execution, dynamic eval, filesystem/network operations, new dependencies, obfuscation, and changes to build workflows or application behavior. Never execute the submitted TXT as a script. Regenerate meshes with the verified Bob executable in a restricted sandbox using reviewed recipe code. Never import an unreviewed binary mesh.
- Evidence: distinguish actual construction phases, ruins and hypotheses; verify major dimensions, identifying traits, attribution and license. Compare previews against sources. Do not copy unlicensed material.

## Integrate and release

1. In a separate owner-controlled working copy, apply only reviewed changes to intended source files. Confirm the exact diff and reject unrelated files, secrets, changes to fundraising or account settings, workflow changes and dependencies.
2. Rebuild using the trusted pipeline. Run structural checks, browser QA as appropriate and visual inspection. Automated checks do not prove historical accuracy or absence of malicious behavior; human review remains required.
3. Record the issue and contributor's credit. The owner alone authorizes the final commit and publication. Do not attach an unreviewed archive or entire fork to the official repository.
4. Close the issue with the outcome or feedback. If a file cannot be verified safely, reject or request a simpler data-only submission.
