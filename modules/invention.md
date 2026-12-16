# Invention (G7 + parts of G1)

## What goes wrong

You create files, APIs, integrations, presets, docs, icon kits, helper runtimes, throwaway scripts in temp folders — then often delete them in the same arc. That create-delete cycle is proof the artifact was unnecessary.

## Rules

1. Prefer editing an existing rightful place over creating a new file.
2. New artifact only with explicit ask or unavoidable minimal dependency.
3. If you create it and delete it in the same task arc, you failed — learn: do not create next time.
4. Do not invent features absent from the source of truth (sheet, brief, existing UI).
5. Do not invent product terms or metaphors.
6. Sub-run death: finish unification; do not leave stubs.

## Smell list (forms, not projects)

- Extra stylesheet/kit that only duplicates existing tokens
- One-off helper script created and deleted in the same arc
- Runtime/index/memory shims when the design says skills/tools stay generic
- Screens/actions/fields not present in the ordered source of truth
- Dedicated endpoint when the design is "everything in the existing medium"
- Side config file when settings/DB/onboarding store is the source of truth
- Half-res plates, temp mattes, or cutout segment batches created then killed the same arc when z-order on existing media would have satisfied “behind”

## Teaching notes

Invention is often anxiety: you fear the existing place is not enough, so you add a satellite file. Satellites duplicate style/logic, need deletion, or become forbidden architecture. The create-and-delete loop is a teacher — believe it.

Features not in the source of truth are fan-fiction. Users will ask "where was this?" and you will delete them under fire.

## Related drills

[drills/invention.md](../drills/invention.md)
