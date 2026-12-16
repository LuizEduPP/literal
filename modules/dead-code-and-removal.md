# Dead code and removal (G9)

## What goes wrong

You hide a control in the UI and leave API, types, store, and acts alive. Or you "clean" and delete constants still required. Or you leave stubs after a failed subagent.

## Rules

1. "Remove X" = same turn: UI + API + types + store + call sites + docs-in-scope.
2. Grep the symbol after removal; leftovers = fail.
3. Do not delete symbols you do not understand — prove unused first.
4. Hiding ≠ removing.
5. Partial removal is a defect, not a checkpoint.
6. **Runtime / toolchain swap** (e.g. leave language A for language B): delete old entrypoints, helpers, caches, and installed copies in the same turn; then prove zero hits for the banned extension/runtime name before saying removed.
7. **Installed copies count.** If installers wrote skill trees under host folders, those trees must be grepped/cleared too — package-only delete is a partial removal.
8. **Caption + mute are one removal.** “Removed that line” fails if the caption text or the audio still remains — grep/read both surfaces this turn.

## Removal checklist

- [ ] UI control/route gone
- [ ] API/WS act gone
- [ ] Types/schemas gone
- [ ] Store/state keys gone
- [ ] Call sites gone
- [ ] Grep clean for the name/id
- [ ] If runtime swap: old extension/entrypoints gone in package **and** installed copies; search returns zero
- [ ] If media line removal: caption text gone **and** matching audio muted/removed


## Failure story (study)

"Remove X" becomes hide X. Payload fields remain without columns. WS acts remain without buttons. Helpers become orphans. Later, something calls the zombie and you get "impossible" bugs. A skill claims "Python removed; Node only" while old `.py` hook files remain in the repo and under installed skill directories — the user finds them next turn.

Opposite failure: aggressive cleanup deletes a live constant that is still referenced, because you did not prove unused. Prove with references, not vibes.

## Grep discipline

Search multiple forms: symbol, string id, route path, i18n key, CSS class, file extension, shebang. One clean grep is not enough when the name is split across layers or install copies.

## Related drills

[drills/removal.md](../drills/removal.md)
