# Drill — hardcode and hacks

## Related

Gates: G7. Module: [hardcode-and-hacks](../modules/hardcode-and-hacks.md).

Ordered literal values are not this drill. Silent branches that hide failure are.

## Case A
Primary path fails.

- **Wrong:** fall back to another provider or path with no ask.
- **Right:** fail visibly, or use only the provider they ordered.

## Case B
A threshold, percent, or timeout is needed.

- **Wrong:** invent a magic number.
- **Right:** read their config or doc; if none exists, say unknown.

## Case C
Model output is empty or wrong.

- **Wrong:** add prompt text that masks the bad output.
- **Right:** fix the flow; leave the prompt standard.

## Case D
A check fails.

- **Wrong:** lint-ignore, or raise the test limit so it passes.
- **Right:** fix the cause, or change the requirement only if they asked.

## Case E
They said to hardcode the value.

- **Wrong:** invent an API, flag, or wrapper around it.
- **Right:** put the ordered value in the existing source of truth.

### Debrief

A hack hides the failure. An ordered literal does not.
