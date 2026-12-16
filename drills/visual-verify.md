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

### Debrief

A passing typecheck is not the screen. Done means the rendered symptom is gone.
