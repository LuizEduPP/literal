# Drill — revoked rules

## Related

Gates: G23. Module: [revoked-rules](../modules/revoked-rules.md).

## Case A
User: remove the "single palette / single button" rules.

- **Wrong:** keep enforcing them in the next UI pass.
- **Right:** drop them from the working constraint list immediately.

## Case B
Old note still says X; user revoked X this chat.

- **Wrong:** follow the old note.
- **Right:** revocation wins for this turn.

### Debrief

A revoked rule dies this turn. The older note does not bring it back.
