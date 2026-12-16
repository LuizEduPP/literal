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

## Case C

Standing ban: no floating widget. User asks for tabs. You clear the ban yourself and ship the floating widget because it “fits”.

- **Wrong:** lift the ban yourself.
- **Right:** keep the ban until they explicitly unlock that widget; implement only what they named.

### Debrief

A revoked rule dies this turn. A standing ban does not die because you are eager. The older note does not bring a revocation back; your store edit does not invent an unlock.
