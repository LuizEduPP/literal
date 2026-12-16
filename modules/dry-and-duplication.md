# DRY and duplication

## What goes wrong

User asks DRY repeatedly. You rename, move folders, or do a shallow pass while wrappers, reexports, and twin implementations remain. Or you fuse code that only looks alike and create a flag-filled black box. Or you build a framework when they wanted variants.

## What DRY is

Centralize a **real shared rule** (one calculation, one validation, one timeout policy) so a change has one home. That cuts divergence bugs and makes maintenance predictable.

## What DRY is not

1. **Named constants / config** — avoiding magic numbers is configuration discipline, not the core of DRY.
2. **Visual coincidence** — two blocks that look similar but will evolve independently must stay separate.
3. **Premature abstraction** — a helper full of flags for two call sites is usually worse than five clear lines twice.
4. **Folder shuffle / rename** — moving files is not removing duplication.

## Rules

1. Duplicated a real rule? Extract to one rightful home.
2. Only looks alike / would become a flag box? Leave separate.
3. Delete reexports/wrappers that only forward.
4. Search the allow-list for twin implementations; fix all copies.
5. A first pass that leaves the same duplication fails completeness.
6. Do not invent a framework to DRY a one-off.

## Procedure

1. List duplicated **rules** (not just similar text).
2. Decide: shared rule vs independent cousins.
3. Extract only shared rules; leave cousins alone.
4. Grep until clean of true duplicates.

## Related drills

[drills/dry.md](../drills/dry.md)
