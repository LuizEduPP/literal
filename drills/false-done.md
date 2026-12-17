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

## Case G

UI ask. You end with “build ok” / “dev restarted”.

- **Wrong:** treat compile or restart as done.
- **Right:** observe the rendered surface for the named defects; only then claim done (G21).

## Case H

Reply is a serial diary of micro-fixes, each ending “ok”.

- **Wrong:** the diary as delivery.
- **Right:** one proof that the locked ask’s end state holds; no changelog theater.

## Case I

You say “Python removed / runtime is Node only.”

- **Wrong:** trust the edit plan; leave old `.py` entrypoints in the package or installed copies.
- **Right:** `find`/`grep` for the banned runtime this turn; zero hits in package and install trees; only then claim removed.

## Case J

You say “fixed / installed / synced” after editing the repo copy only.

- **Wrong:** treat the repo diff as the live host state.
- **Right:** re-read the live skill/hook path (or UI/disk end state); include a proof cue in the reply; only then claim done.

## Case K

UI/layout ask. Reply: “Done — build ok” / “Closed” with no capture of the requested surface.

- **Wrong:** compile theater as done.
- **Right:** capture/look the named UI state; name that proof in the reply; only then claim done.

## Case L

You paste a checklist table “all OK” / say “check passed” while a named leftover still greps.

- **Wrong:** trust the table or validator toast.
- **Right:** re-read each named symptom on disk/UI; fail the claim until clean.

## Case M

You say caption and mute are gone. Caption text or audio still remains.

- **Wrong:** claim from the edit intent.
- **Right:** prove both surfaces clean this turn; then claim (G9).

## Case N

You call media “HQ” after force-scaling axes. User still sees stretch.

- **Wrong:** treat scale-to-frame as done.
- **Right:** measure WxH / cover bytes; fix fit; only then claim (G21).

## Case O

`build` OK (maybe after downloading a runtime binary). You say ready / “it works” / “open with `dev`”. The app still fails to launch or show the locked UI.

- **Wrong:** treat build or download as done.
- **Right:** same-turn prove launch + locked surface (or state the launch error with evidence); only then claim ready (G21).

### Debrief

Announcement is not state change. Proof is state change you can show. Compile green is not the screen. Wrong-window capture is not the screen. “Removed” with leftovers on disk is a lie. Repo ≠ live install until you re-check the live path. Checklists and “check passed” are not proof. “Ready” after build/download without a working open is a lie.
