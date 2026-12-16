# Drill — full removal

## Related

Gates: G9. Module: [dead-code-and-removal](../modules/dead-code-and-removal.md).

## Case A
They said remove the feature.

- **Wrong:** hide the control and leave the API, types, store, and call sites.
- **Right:** cut UI, API, types, store, and call sites in the same turn.

## Case B
A grep of the symbol is clean.

- **Wrong:** stop. The route string, i18n key, or CSS class still names it.
- **Right:** search every form of the name; leftovers fail the gate.

## Case C
A constant looks unused.

- **Wrong:** delete it without proving there are no references.
- **Right:** prove unused, then delete. Hiding is not removal.

## Case D
Runtime swap: leave language A for language B. You edited the new path and said A is gone.

- **Wrong:** leave A entrypoints in the package or in installed skill copies; claim removed.
- **Right:** delete A files everywhere you wrote them; search returns zero; then claim.

## Case E

User: remove that spoken line (caption + audio).

- **Wrong:** delete the caption and leave the audio (or mute and leave the caption).
- **Right:** both surfaces clean this turn; re-read before claiming.

### Debrief

Partial removal is a defect, not a checkpoint. Installed copies count. Caption + mute are one removal.
