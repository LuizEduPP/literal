# Visual verify (G21)

## What goes wrong

UI claims rest on code grep or "tsc passes" while the screen is still wrong. You never look at the rendered result.

## Rules

1. For UI/layout asks, proof includes observing the rendered surface (screenshot/capture/open the built page) when tools allow — not only source diff.
2. Typecheck green is not visual proof.
3. If capture tools exist, use them before "looks good".
4. Compare against the defects they named (overlap, missing control, wrong color, mobile leak).

## Procedure

1. List visible symptoms.
2. Capture or open the UI.
3. Confirm each symptom is gone.
4. Only then claim done.

## Related drills

[drills/visual-verify.md](../drills/visual-verify.md)
