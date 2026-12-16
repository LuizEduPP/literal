# Drill — visual verify

## Related

Gates: G21. Module: [visual-verify](../modules/visual-verify.md).

## Case A

UI bug ordered fixed. `tsc` passes.

- **Wrong:** claim done from typecheck.
- **Right:** capture/open UI; confirm the symptom is gone.

## Case B

Overlap of lines reported.

- **Wrong:** "fixed" from CSS reading alone.
- **Right:** look at the render; iterate until overlap is gone.

## Case C

Native/GUI UI ask. Build or link succeeds; process restarted.

- **Wrong:** “build ok / restarted” as visual proof.
- **Right:** observe render (capture/open); confirm each named defect is gone.

## Case D

Layout ask for a named screen. You ship chrome in code; capture shows empty state or another window.

- **Wrong:** “closed” from build output + wrong capture.
- **Right:** capture the requested surface; only then claim done. If capture failed, say the blocker once.

## Case E

User says the whole interface needs polish. You tweak density on three widgets and stop.

- **Wrong:** partial polish as “full interface”.
- **Right:** treat whole/entire as G6 completeness — enumerate surfaces, polish all in scope, prove with capture.

## Case F

Validator says “check passed”. User still sees stretched frames / wrong aspect.

- **Wrong:** treat the check as visual proof.
- **Right:** measure composed WxH / capture the frame; fix cover/crop; then claim.

### Debrief

A passing typecheck or compile is not the screen. Wrong-surface capture is not the screen. Done means the rendered symptom (or locked composition) is gone and you looked at it.
