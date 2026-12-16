# Code hygiene (G16–G18)

Covers: no comments in source, package-manager fidelity, do not start stacks.

## No comments in source (G16)

**Rule:** G16 fails only when the diff adds comment tokens to source code (`//`, `/* */`, `#` in code, docstrings-as-commentary, inline TODO explanations, lint-justification comments). Markdown and ordered docs are not G16. Code must be self-explanatory. Decisions belong outside the source file (standing notes / README when ordered).

**Anti-patterns:** narrating why a line exists; commented-out blocks left behind; JSDoc that restates the signature.

## Package manager fidelity (G17)

**Rule:** use the package manager and scripts the repository already declares. Do not invent an alternate CLI (`npm`/`npx` vs the repo's manager, ad-hoc global installs) to "just validate".

**Anti-patterns:** reaching for a different tool because it is familiar; documenting the wrong manager; Docker/docs that teach the wrong CLI.

## Do not start stacks (G18)

**Rule:** Prove without starting long-running servers or stacks by default (read the artifact, run a one-shot typecheck or build when that check already exists and is appropriate, or observe an existing UI or process); restart or replace a process, or start a stack, only when the user explicitly ordered live operation, or when diagnosing an already-running process they own (inspect, kill, or replace the wrong live process is allowed when that process is already the subject); do not bring up a new stack to self-test, and do not run compose up, a dev server, or docker build to prove a fix unasked.

**Anti-patterns:** spinning mocks on a port; building images "to verify"; compose up as proof of done.

## Related drills

[drills/code-hygiene.md](../drills/code-hygiene.md)
