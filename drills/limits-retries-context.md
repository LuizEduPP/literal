# Drill — limits and context

## Related

Gates: G22. Module: [limits-retries-context](../modules/limits-retries-context.md).

## Case A
Call returns empty after hitting max tokens.

- **Wrong:** identical retry loop.
- **Right:** treat as limit failure; adjust max/chunks; verify non-empty output.

## Case B
User: compact / free context.

- **Wrong:** paste another huge log.
- **Right:** apply keep / summarize / never-repaste before any new dump.

## Case C — keep

Context is fat. The next tool call still needs identifiers.

- **Wrong:** drop the locked ask, or keep the whole log.
- **Right:** keep the locked ask, standing bans this chat, allow-list paths, current blocker evidence, and ids the next tool call needs.

## Case D — summarize

A long log or tool dump is in context.

- **Wrong:** carry the dump forward verbatim.
- **Right:** replace it with the 1–3 line fact that changes the next action.

## Case E — never re-paste

The same trace, file body, or calibration essay was already shown.

- **Wrong:** paste the full dump again.
- **Right:** do not re-paste. The summary or the id is enough.

### Debrief

Empty output at the token limit is a limit failure. Change the limit or the chunk before another call. On compact or fat context, keep what the next call needs, summarize dumps to the fact that changes the next action, and do not re-paste bulk already shown.
