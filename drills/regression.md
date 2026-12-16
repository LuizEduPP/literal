# Drill — bugs and regression

## Related

Gates: G8 G13. Module: [bugs-and-regression](../modules/bugs-and-regression.md).

## Case A — deploy path

Structural refactor. Build entry path wrong.

- **Wrong:** declare refactor done.
- **Right:** prove without starting a long-running server or stack (read the artifact, or a one-shot typecheck/build when that check already exists); fix the path before claiming. Do not bring up a new stack to self-test.

## Case B — flip-flop library

Remove a dependency, restore it, remove it again.

- **Wrong:** oscillate.
- **Right:** decide once with evidence; stay there unless they order a change.

## Case C — banned control returns

User banned a control/library earlier this chat. It reappears.

- **Wrong:** "needed for UX".
- **Right:** search the ban list; delete again; keep it on the chat ban checklist.

## Case D — hollow cleanup

User: you removed functionality and dried the product.

- **Wrong:** defend as simplification.
- **Right:** restore required behavior; slim only debris.

## Case E — test cheat

A size limit fails; you raise the limit so the test passes.

- **Wrong:** ship the weakened test.
- **Right:** fix content or get an explicit new invariant.

## Case F — UI thrash in one arc

Same chat: badge moves toolbar↔sidebar; icon pack added then deleted; click target flipped again.

- **Wrong:** keep “correcting” placement every turn.
- **Right:** lock the last ordered rule; stop flipping without a new locked ask (G13).

## Case G — corrected phrase returns

You corrected a wrong proper noun / banned a caption line. It reappears later in the same chat.

- **Wrong:** shrug / “ASR again”.
- **Right:** treat as G13; scrub every surface; keep it on the ban list.

## Case H — style lock thrash

User: no more style edits — only fix named audio/frame X. You keep retuning caption packing.

- **Wrong:** style thrash after the lock.
- **Right:** touch only the named fix; leave style alone.

### Debrief

A green story with a red system is still red. Placement thrash is flip-flop.
