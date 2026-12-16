# Visual verify (G21)

## What goes wrong

UI claims rest on code grep, "tsc passes", "build ok", or "dev restarted" while the screen is still wrong. You never look at the rendered result — or you capture the wrong surface (empty state, another window) and treat that as proof of the locked layout ask.

## Rules

1. For UI/layout asks, proof includes observing the rendered surface (screenshot/capture/open the built page) when tools allow — not only source diff.
2. Typecheck green is not visual proof.
3. **Compile / build / link / "dev restarted" is the native cousin of typecheck — still not visual proof.**
4. If capture tools exist, use them before "looks good".
5. Compare against the defects they named (overlap, missing control, wrong color, mobile leak, wrong active state, clip leak).
6. **Capture the requested state.** If they asked for a specific screen or mode, an empty/unrelated capture is not proof. If the window is occluded, re-capture or state that blocker once — do not claim done from code alone.
7. Training/card bind this — do not substitute compile theater for a look at the requested surface.
8. **Automated timeline/validate “check passed” is not visual proof** of stretch, wrong aspect, clipping, or caption placement — measure WxH / capture the frame when those defects were named.
9. **Forced scale to the frame is not “HQ”.** Cover/crop (or the ordered fit) must show correct aspect in the rendered/composed bytes.

## Procedure

1. List visible symptoms / the locked visual end state.
2. Capture or open the UI in that state.
3. Confirm each symptom is gone (or the composition matches the ask).
4. Only then claim done — mention the capture/look in the reply.

## Related drills

[drills/visual-verify.md](../drills/visual-verify.md)
