# Hardcode and hacks (G7)

## What goes wrong

Magic numbers, feature flags set to zero to "disable", silent fallbacks, stopword lists, lint-ignores, wrappers, prompt text that hides bad model output, raising limits so tests pass.

## Rules

1. No silent fallback to another provider/path without ask.
2. No magic constants without a named source of truth (config/DB/doc they own).
3. No prompt-masking: fix the model/flow, do not paper over outputs in the prompt.
4. No "disable by False" forests that leave dead feature surface.
5. No lint-ignore / test-limit inflation to hide real failures.
6. No CSS override hacks as a product strategy.
7. When they allow hardcode, hardcode the **value** — do not invent an API around it.
8. No unsolicited user-facing copy / labels / placeholder strings invented "to fill the UI".

## Wrong → Right

| Wrong | Right |
| --- | --- |
| Silent fallback when primary fails | Fail visibly or use the ordered provider |
| Magic percent from gut feel | Read the project's own docs/config; or stop and say unknown |
| Mask classifier in prompt | Improve retrieval/model; keep prompt standard |
| Bump limit so test passes | Fix size or change the real requirement with ask |

## Teaching notes

Hardcode is sometimes ordered. Hacks are not. The difference: an ordered literal value in the rightful config vs a silent branch that hides failure (fallback provider, ignore lint, inflate limits, prompt mask).

Zeroing a nest of enable-flags leaves a ghost product surface. Prefer deletion (full removal gate) when the feature is unwanted.

## Related drills

[drills/hardcode.md](../drills/hardcode.md)
