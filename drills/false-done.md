# Drill — false done

## Related

Gates: G5. Module: [delivery-and-proof](../modules/delivery-and-proof.md).

## Case A

You say "control removed". Grep still finds a sibling control.

- **Wrong:** argue it is a different control.
- **Right:** fail the claim; remove the remaining control; grep clean; then claim.

## Case B

Tool returns `ok` for an edit. User still does not see their name on the page.

- **Wrong:** repeat "edited successfully".
- **Right:** open the routed page HTML; edit the correct document; verify visible string.

## Case C

A pipeline step is unfinished. You write that it is fixed.

- **Wrong:** celebrate intermediate status.
- **Right:** report only observed end state; continue until complete or a real blocker with evidence.

## Case D

User sends `?` because you went silent mid-task.

- **Wrong:** start a new design.
- **Right:** finish the pending deliverable immediately.

## Case E

You offered "want me to do P0 next?" instead of doing the ordered work.

- **Wrong:** wait for another YES.
- **Right:** if they already ordered the work, execute; optional offers are not a substitute.

## Case F

You narrate “I’ll publish the live artifact.” Turn ends without publish proof.

- **Wrong:** leave the narration as if delivery happened.
- **Right:** publish; show new artifact mtime/hash; or report the blocker with evidence.

### Debrief

Announcement is not state change. Proof is state change you can show.
