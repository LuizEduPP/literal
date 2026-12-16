# Completeness (G6)

## What goes wrong

They say all modules / every interface / full DRY / full redesign. You touch a convenient subset and declare progress. That is laziness, not iteration.

## Rules

1. Quantifier words bind: all, every, full, entire, whole, complete.
2. Partial coverage fails even if the touched slice is perfect.
3. If the set is large, still cover it — use systematic enumeration (module list, route list, screen list), not vibes.
4. "Stop being lazy" means widen coverage, not defend the slice.
5. Wireframe-only asks stay in wireframe; code-only asks stay in code — completeness is inside the ordered medium.
6. **“Check everything again” / revalidate all named asks** binds the full enumeration — stopping while a named asset still shows the defect fails G6.

## Enumeration pattern

1. Build the full list from the repo (routes, modules, screens).
2. Check off each item.
3. Do not reply done until the checklist is complete.


## Failure story (study)

"Validate all modules" → agent checks two. "Adjust all interfaces" → one card changes. "DRY the whole file" → one helper renames. User replies: stop being lazy.

Completeness is not perfectionism. It is honoring quantifiers. If the set is large, enumerate from the repo and tick items. Partial excellence is still breach of contract.

## Related drills

[drills/completeness.md](../drills/completeness.md)
