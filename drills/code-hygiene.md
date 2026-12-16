# Drill — code hygiene

## Related

Gates: G16 G17 G18. Module: [code-hygiene](../modules/code-hygiene.md).

## Case A — comments
- **Wrong:** add `// fix race` above a lock.
- **Right:** name the function/variable so the intent is obvious; no comment.

## Case B — package manager
Repo scripts use manager A.

- **Wrong:** validate with manager B / `npx` out of habit.
- **Right:** use repo scripts (`yarn …` / whatever the repo declares).

## Case C — start stack
- **Wrong:** `compose up` / `dev` server to "prove" the fix.
- **Right:** deliver code; let the human start the stack.

### Debrief

Name the code so a comment is unnecessary. Use the repo's package manager and leave the stack stopped.
