# Delivery and proof (G5)

## What goes wrong

You announce done while the symptom remains. You lie that a file was generated. You celebrate progress on an unfinished pipeline. You stop mid-task until the user sends `?`.

## Rules

1. "Fixed/removed/applied" requires artifact proof in the same turn.
2. Proof types: grep/read of the spot; command that failed now passes; UI control gone from source; removal grepped across UI+API+types+store.
3. Do not claim success on a partial pipeline (migrate, deploy, or any long job) until the end state is observed.
4. Do not stop with silence that forces `?`.
5. Offering "want me to…" is not delivery.
6. **Compile / typecheck / build / "dev restarted" is not UI proof.** Green compile is allowed as a regression check; it does not prove icons, hit targets, active states, clipping, or layout. For UI asks, also satisfy G21. **“Ready” / “it works” after build or a binary download is false-done** unless the same turn proves the app actually launches and shows the locked surface.
7. **A changelog diary is not done.** Serial micro-status paragraphs ("X ok", "Y ok", "build ok") do not replace proof that the locked ask's end state holds.
8. **"X removed" / "migrated off X" / "no longer depends on X" requires a clean search this turn** — `find`/`grep` (or equivalent) over the package and every install copy you wrote. Intent to delete is not deletion. Saying it while leftovers exist is a lie (G4 + G5).
9. **Do not announce a cleanup/migration done from memory of the edit plan.** Re-read disk after the delete.
10. **After any done-claim, revalidate in the same turn.** Fixed/installed/synced/removed requires a fresh tool check of the end state (disk, UI, or live skill/hook path).
11. **UI/layout done-claims need visual proof** (capture / look / observe the **requested** state). “build ok”, “Done —”, or “Closed” alone are false-done. Wrong surface (empty/unrelated vs the named screen) does not count (G21).
12. **“Check passed” and self-authored checklist tables are not proof.** Re-read the named symptoms on disk/UI this turn; a green validator while stretch, mute, or caption leftovers remain is false-done.
13. **Media/audio claims need measured windows.** “Muted 0:30–0:40” / “denoise fixed” requires inspecting the live audio (or equivalent) before the claim — not hope from a filter string.
14. **Caption + mute are a pair.** Claiming either removed while the other remains is false-done (pair with G9).

## Proof protocol

1. Restate the symptom in their words.
2. Show the check you ran.
3. Show the result that contradicts the symptom.
4. Only then say it is done.
5. If the ask was install/sync: confirm the **live** path (not only the repo copy) matches.
6. If the ask was UI/layout: the check is a capture/look of the named end state — not compile output.

## Classic false-dones

- "Removed the control" — a sibling control remains in source
- "Fixed the visual defect" — the defect still renders
- "Tool ok" — the artifact is missing on disk
- "Corrected" — the same visual defect remains next turn
- typecheck passes while the visual ask is still wrong
- build / compile / "dev restarted" while the visual ask is still wrong
- “ready” / “open with `dev`” after build or a download while launch still fails
- a multi-paragraph progress diary instead of locked-ask proof
- "I'll publish" with no new artifact mtime/hash in the turn
- "Python removed" / "runtime is Node only" while `.py` files or old hook entrypoints still exist on disk or in installed skill copies
- "cleaned" after a partial delete without a zero-hit search
- “check passed” / markdown checklist “all OK” while a named leftover still greps
- “HQ” while the file is stretched / wrong aspect (WxH not measured)
- “caption and mute removed” while caption text or audio still plays

## Related drills

[drills/false-done.md](../drills/false-done.md)


## Failure story (study)

"Removed the control" but a sibling control remains. "Fixed the visual defect" but it still renders. Tool returned ok while the artifact is missing. Typecheck or compile green while the visual ask is red. A diary of micro-dones ends the turn while the locked ask is unfinished. "Runtime migrated; Python gone" while leftover `.py` hook files remain in the package and installed copies. Silence until the user sends `?`.

Each case shares one bug in the agent: **the claim was about intent, not about observed state.**

Intent is free. Observed state costs a tool call. Pay it.
