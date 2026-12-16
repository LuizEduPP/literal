# Drill — unsolicited surface

## Related

Gates: G19. Module: [unsolicited-surface](../modules/unsolicited-surface.md).

## Case A
User wants natural browser UX.

- **Wrong:** add `--web --gui --ip` flags.
- **Right:** no flags; natural path.

## Case B
Script grew twelve env knobs.

- **Wrong:** keep them "for flexibility".
- **Right:** keep only real secrets/endpoints; constants for the rest.

## Case C
- **Wrong:** add a test suite unasked.
- **Right:** skip tests until ordered.

## Case D
- **Wrong:** fat image with whole dependency trees unasked.
- **Right:** minimal image for the ask.

## Case E
Bug was input/camera only.

- **Wrong:** also reskin meshes / change look “while here” and claim logic is untouched.
- **Right:** fix only the ordered surface; skin needs its own ask.

### Debrief

Flags, knobs, tests, and skin you were not asked for are extra product. Ship the ordered surface only.
