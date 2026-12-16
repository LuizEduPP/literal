# Idempotency / skip existing (G24)

## What goes wrong

You redo work whose output already exists on disk, re-download, re-generate, or re-run a pipeline that should skip completed artifacts.

## Rules

1. Before expensive work, check whether the target artifact already exists and is valid.
2. Honor skip rules already in the project (hash files, manifests, existing outputs).
3. Do not delete-and-recreate as a substitute for skip logic unless ordered.
4. Re-running must be safe: no duplicate side effects without ask.

## Related drills

[drills/idempotency.md](../drills/idempotency.md)
