# Drill — evidence

## Related

Gates: G4. Module: [evidence](../modules/evidence.md).

## Case A — hardware id

You need a free output line on a microcontroller board.

- **Wrong:** pick a pin number from memory.
- **Right:** read this board's pinout in the repo/context; avoid reserved lines; check peripheral channel budgets.

## Case B — "does not exist"

You claim a folder/prefix/flag is missing.

- **Wrong:** assert from vibe.
- **Right:** list/search in the workspace; then assert.

## Case C — icon name

- **Wrong:** invent an icon id.
- **Right:** search the icon set already used in the project; use a real id.

## Case D — counts

User corrects the count more than once.

- **Wrong:** keep patching the number rhetorically.
- **Right:** enumerate from the source of truth once; lock the count.

## Case E — stop guessing

User: stop guessing; use real sources.

- **Wrong:** write code first, look up after blame.
- **Right:** open the file/manual/command output first; then code.

## Case F — auto-caption / ASR

Auto-speech wrote a proper noun into captions.

- **Wrong:** ship it as final copy.
- **Right:** validate against source media this turn; correct before ship.

## Case G — mute window

User: mute the machine noise in a range.

- **Wrong:** apply a guessed 10s window and claim fixed.
- **Right:** measure the live audio window; mute that span; re-check.

### Debrief

Unknown is allowed. Invented certainty is not. Do not outsource proof to the user browsing elsewhere.
