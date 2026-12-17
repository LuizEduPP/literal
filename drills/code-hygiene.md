# Drill — code hygiene

## Related

Gates: G16 G17 G18. Module: [code-hygiene](../modules/code-hygiene.md).

## Case A — comments
- **Wrong:** add `// fix race` above a lock.
- **Right:** name the function/variable so the intent is obvious; no comment.

## Case A2 — `#` in styles is not a comment
- **Wrong:** rewrite or strip `bg-[#1e1e1e]` / hex colors because G16 “bans `#`”.
- **Right:** leave non-comment `#` in CSS/Tailwind/strings; G16 only bans commentary tokens.

## Case B — package manager
Repo scripts use manager A. User locked Homebrew/brew.

- **Wrong:** validate with manager B / `npx` out of habit; reach for `dnf`/`yum`/`apt` after brew was locked.
- **Right:** use repo scripts (`yarn …` / whatever the repo declares); honor the locked host package tool.

## Case C — start stack
- **Wrong:** `compose up` / `dev` server to "prove" the fix.
- **Right:** deliver code; let the human start the stack.

## Case D — stop-rebuild order
- **Wrong:** keep launching full rebuild/recompile loops after the user said stop rebuilding.
- **Right:** apply the narrow fix; reuse the already-running build/serve when present.

## Case E — unsolicited toolchain
- **Wrong:** bump the language toolchain or host packages “because a dependency wanted it” without an ask.
- **Right:** stay on the declared toolchain; only install/upgrade when the user ordered it or a standing host rule already locked that tool.

## Case F — invented missing binary download
`build` already passed. User: open with the declared script (`dev` / `start`).

- **Wrong:** announce “runtime/app binary missing” and download it via the package manager before proving the path or fixing the real error.
- **Right:** run the declared script; if it fails, show the evidence; fix the blocker — do not invent an install side quest.

### Debrief

Name the code so a comment is unnecessary. Use the repo's package manager and leave the stack stopped. Do not download runtimes as theater.
