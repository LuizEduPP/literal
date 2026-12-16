# Unsolicited surface (G19)

## What goes wrong

Extra CLI flags, env knobs, config switches, unasked tests, dependency/image bloat — "while we're here" surfaces the user must now own.

## Rules

1. No parameters, flags, or knobs that were not ordered.
2. Prefer fixed constants over "everything configurable" unless they asked for knobs.
3. No test files/suites without an explicit ask.
4. No dependency or image bloat without an explicit ask (shipping `node_modules`, extra runtimes, giant layers).
5. If a prior version over-knobbed the world, collapse to the real env/inputs they named; leave the rest as constants.
6. No unsolicited logging, debug dumps, or instrumentation in code or replies.
7. No unsolicited **visual/skin/render** change while claiming “logic stayed the same” — skin is a product surface; it needs an explicit ask.
8. **No default-on for new behavior** unless they ordered the default. Shipping a new collapse/filter/mode "on by default" is an unsolicited product surface.

## Wrong → Right

| Wrong | Right |
| --- | --- |
| Add `--force`, `--gui`, `--ip` when they wanted natural UX | No flags; natural path |
| Ten env vars for one script | Only the real secrets/endpoints; constants otherwise |
| Add tests to "be safe" | Only if ordered |
| Fattest image "just in case" | Minimal layers for the ask |
| Retheme/reskin meshes “while fixing look” unasked | Touch only the ordered bug surface |
| New hide/collapse/filter feature defaulted on unasked | Off or prior behavior until they order the default |

## Related drills

[drills/unsolicited-surface.md](../drills/unsolicited-surface.md)
