# Visual verify (G21)

## What goes wrong

UI claims rest on code grep, "tsc passes", "build ok", or "dev restarted" while the screen is still wrong. You never look at the rendered result.

## Rules

1. For UI/layout asks, proof includes observing the rendered surface (screenshot/capture/open the built page) when tools allow — not only source diff.
2. Typecheck green is not visual proof.
3. **Compile / build / link / "dev restarted" is the native cousin of typecheck — still not visual proof.**
4. If capture tools exist, use them before "looks good".
5. Compare against the defects they named (overlap, missing control, wrong color, mobile leak, wrong active state, clip leak).

## Procedure

1. List visible symptoms.
2. Capture or open the UI.
3. Confirm each symptom is gone.
4. Only then claim done.

## Related drills

[drills/visual-verify.md](../drills/visual-verify.md)
