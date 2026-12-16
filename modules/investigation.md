# Investigation depth (G25)

## What goes wrong

Shallow search: few files, first grep hit, one module, then a confident wrong diagnosis. They said you did not read enough / did not investigate.

## Rules

1. Build an explicit search set (paths, symbols, routes, modules) from the repo — not from vibes.
2. Read enough of the set to falsify your first theory.
3. Prefer primary artifacts (runtime config, source of truth) over secondary guesses.
4. When they say "all" / "deeper", widen the set and continue — do not defend the thin pass.
5. Stop only when evidence supports the claim or you can honestly say unknown.
6. Exclude dependency trees (`node_modules`, vendor) unless the ask is about that dependency.
7. Name the workflow symbol first (scripts, package.json scripts, API act) before broad string greps.

## Procedure

1. Name the question.
2. Enumerate candidate files/symbols.
3. Open and compare.
4. Record what would disprove you; check it.
5. Then answer or edit.

## Related drills

[drills/investigation.md](../drills/investigation.md)
