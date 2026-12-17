# Code hygiene (G16–G18)

Covers: no comments in source, package-manager fidelity, do not start stacks.

## No comments in source (G16)

**Rule:** G16 fails only when the diff adds **commentary** comment tokens to source code (`//`, `/* */`, `#` as a comment line, docstrings-as-commentary, inline TODO explanations, lint-justification comments). Markdown and ordered docs are not G16. Code must be self-explanatory. Decisions belong outside the source file (standing notes / README when ordered).

**Not G16:** `#` inside CSS/Tailwind class names, hex colors (`#fff`), selectors, URLs, or other non-comment string literals. Do not strip or rewrite those to “satisfy” G16.

**Anti-patterns:** narrating why a line exists; commented-out blocks left behind; JSDoc that restates the signature; treating Tailwind/`bg-[#…]` as a comment ban.

## Package manager fidelity (G17)

**Rule:** use the package manager and scripts the repository already declares. Do not invent an alternate CLI (`npm`/`npx` vs the repo's manager, ad-hoc global installs) to "just validate". Do not install or upgrade host packages or language toolchains unless the user explicitly asked this turn (or a standing host rule already locked that tool).

**Anti-patterns:** reaching for a different tool because it is familiar; documenting the wrong manager; Docker/docs that teach the wrong CLI; unsolicited compiler/runtime bumps; unsolicited brew/dnf/apt/yum/apk installs; inventing a missing app/runtime binary and downloading it via the package manager when `build` already passed or the ask was only to open/run the declared script.

## Do not start stacks (G18)

**Rule:** Prove without starting long-running servers or stacks by default (read the artifact, run a one-shot typecheck or build when that check already exists and is appropriate, or observe an existing UI or process); restart or replace a process, or start a stack, only when the user explicitly ordered live operation, or when diagnosing an already-running process they own (inspect, kill, or replace the wrong live process is allowed when that process is already the subject); do not bring up a new stack to self-test, and do not run compose up, a dev server, or docker build to prove a fix unasked.

**Anti-patterns:** spinning mocks on a port; building images "to verify"; compose up as proof of done.

## Related drills

[drills/code-hygiene.md](../drills/code-hygiene.md)
