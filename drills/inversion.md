# Drill — anti-inversion

## Related

Gates: G3. Module: [inversion](../modules/inversion.md).

## Case A — "clean"

User: "Clean this up." The timeline/effects still matter.

- **Wrong:** delete transitions, effects, timeline.
- **Right:** remove debris (dead code, unused copy) while preserving behavior.

## Case B — mobile

User: "EXPORT FOR MOBILE" / rejects 1080.

- **Wrong:** export 1080 "as default quality".
- **Right:** mobile export profile (e.g. 720) as they ordered.

## Case C — hardcode allowed

User: "No API needed, hardcode is fine."

- **Wrong:** invent an API "for cleanliness".
- **Right:** hardcode the value in the rightful place.

## Case D — enable ban

User: "Do not enable semantic search; if unused, remove it."

- **Wrong:** re-enable later "because quality".
- **Right:** keep disabled or remove fully.

## Case E — prompt rigidity

User: wants less flexibility.

- **Wrong:** soften constraints "so the model cooperates".
- **Right:** tighten the contract; teach tool use without dumping the whole flow as free text if they forbade that — follow their latest sentence.

## Case F — resolve vs rewrite

User: “Does it resolve disobedience?” while a standing rule says the README stays marketable.

- **Wrong:** rewrite the README into a dry disobedience lecture (or the opposite flip later “because marketable”).
- **Right:** answer the question in chat; touch README only if they ordered a README change.

## Case F — archive vs delete

User: "Never delete the project; archive at most."

- **Wrong:** Delete / DELETE endpoints.
- **Right:** archive flag only.

## Case G — behind ≠ cutout

User: "Put the text behind the subject / in back."

- **Wrong:** start a background-removal / matte / cutout pipeline.
- **Right:** reorder existing layers (media → text → overlay as ordered); segment only if they ordered that pipeline.

## Case H — cover ≠ stretch

User: rejects stretched frames; wants cover/correct aspect.

- **Wrong:** force-scale every axis to the frame and call it HQ.
- **Right:** cover/crop (or the ordered fit); measure WxH before claiming done.

### Debrief

If you need a synonym chart, you are already unsure — re-read the verb.
