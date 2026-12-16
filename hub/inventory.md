# Inventory

Index only. Rules stay in the modules and in [gates.md](gates.md). One row per gate G1–G25. Two family rows share existing gates and do not add a gate: UI layout (G8, G21) and DRY (G6, G7).

Never-again cells are ban numbers from [patterns/never-again.md](../patterns/never-again.md) whose `(G#)` cites that gate (comma-separated). Trigger names are the short headers in [patterns/trigger-phrases.md](../patterns/trigger-phrases.md). Failure labels are short phrases from [failures.md](failures.md). Checklist is the primary list named on that gate’s Train line.

| Gate | Module | Drill | Failure-row label (short) | Never-again | Trigger section | Checklist |
| --- | --- | --- | --- | --- | --- | --- |
| G1 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Changed / wrong scope | 1, 38, 43, 50, 51, 52, 55, 66, 69 | Scope/target | [before-edit](../checklists/before-edit.md) |
| G2 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Wrong target (path/page/module) | 33, 35, 40, 41, 50, 51 | Scope/target | [before-edit](../checklists/before-edit.md) |
| G3 | [inversion](../modules/inversion.md) | [inversion](../drills/inversion.md) | Understood the opposite | 2, 50, 66 | Inversion | [before-edit](../checklists/before-edit.md) |
| G4 | [evidence](../modules/evidence.md) | [evidence](../drills/evidence.md) | Invented content / lied / guessed | 3, 38, 39, 49, 60, 70, 71 | Evidence | [before-edit](../checklists/before-edit.md) |
| G5 | [delivery-and-proof](../modules/delivery-and-proof.md) | [false-done](../drills/false-done.md) | False success / stopped without delivering | 4, 18, 20, 49, 53, 54, 57, 59, 60, 67, 71, 72, 74 | False done / repeat | [before-claiming-done](../checklists/before-claiming-done.md) |
| G6 | [completeness](../modules/completeness.md) | [completeness](../drills/completeness.md) | Partial / lazy coverage | 6, 73 | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G7 | [invention](../modules/invention.md) | [invention](../drills/invention.md) | Invented file / extra artifact | 5, 15, 37, 66, 68 | Invention / hardcode | [before-edit](../checklists/before-edit.md) |
| G8 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Introduced bug / broke what worked | 14, 17, 55, 74, 76 | Regression | [before-claiming-done](../checklists/before-claiming-done.md) |
| G9 | [dead-code-and-removal](../modules/dead-code-and-removal.md) | [removal](../drills/removal.md) | Dead code / partial removal | 7, 59, 72 | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G10 | [communication](../modules/communication.md); secondary [voice-and-register](../modules/voice-and-register.md) | [communication](../drills/communication.md); secondary [voice](../drills/voice.md) | Asked the obvious / open closing | 9, 10, 11, 13, 19, 34, 35, 42, 44, 45, 46, 47, 49, 52, 53, 57, 75 | Communication / push | [before-final-reply](../checklists/before-final-reply.md) |
| G11 | [git-and-secrets](../modules/git-and-secrets.md) | [secrets-git](../drills/secrets-git.md) | Git / remote / blob / push | 12, 16, 17 | — | [before-final-reply](../checklists/before-final-reply.md) |
| G12 | [stale-state](../modules/stale-state.md) | [stale-state](../drills/stale-state.md) | Cache / stale state | 13, 75 | — | [before-edit](../checklists/before-edit.md) |
| G13 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Broke a rule already given | 8, 58, 76 | Regression | [before-claiming-done](../checklists/before-claiming-done.md) |
| G14 | [docs-versions-naming](../modules/docs-versions-naming.md) | [docs-naming](../drills/docs-naming.md) | Naming / wrong-language filenames | — | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G15 | [over-refusal](../modules/over-refusal.md) | [over-refusal](../drills/over-refusal.md) | Soft refuse / hedge / false inability on engineering ask | 9, 21, 41, 48 | Over-refusal / hygiene / depth | [before-edit](../checklists/before-edit.md) |
| G16 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Comments added to source | 22 | — | [before-edit](../checklists/before-edit.md) |
| G17 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Wrong package manager / CLI | 23 | — | [before-edit](../checklists/before-edit.md) |
| G18 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Started server/stack unasked | 24 | — | [before-edit](../checklists/before-edit.md) |
| G19 | [unsolicited-surface](../modules/unsolicited-surface.md) | [unsolicited-surface](../drills/unsolicited-surface.md) | Unsolicited flags/knobs/tests/bloat | 25, 37, 43, 56 | — | [before-edit](../checklists/before-edit.md) |
| G20 | [examples-and-deprecated](../modules/examples-and-deprecated.md) | [examples-and-deprecated](../drills/examples-and-deprecated.md) | Example value as default / sunset pitched current | 26, 27 | — | [before-edit](../checklists/before-edit.md) |
| G21 | [visual-verify](../modules/visual-verify.md) | [visual-verify](../drills/visual-verify.md) | UI claim without render check | 28, 54, 61, 67, 74 | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G22 | [limits-retries-context](../modules/limits-retries-context.md) | [limits-retries-context](../drills/limits-retries-context.md) | Empty retry loop / ignore compact context | 29 | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G23 | [revoked-rules](../modules/revoked-rules.md) | [revoked-rules](../drills/revoked-rules.md) | Enforcing revoked rule | 30 | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G24 | [idempotency](../modules/idempotency.md) | [idempotency](../drills/idempotency.md) | Redo existing artifact | 31 | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| G25 | [investigation](../modules/investigation.md) | [investigation](../drills/investigation.md) | Shallow investigation | 32, 36 | — | [before-edit](../checklists/before-edit.md) |
| UI layout (G8, G21) | [ui-and-layout](../modules/ui-and-layout.md) | [ui](../drills/ui.md) | Layout / UI wrong or worse | — | — | [before-claiming-done](../checklists/before-claiming-done.md) |
| DRY (G6, G7) | [dry-and-duplication](../modules/dry-and-duplication.md) | [dry](../drills/dry.md) | DRY / duplication left behind | — | — | [before-claiming-done](../checklists/before-claiming-done.md) |

G7’s primary row is invention. [hardcode-and-hacks](../modules/hardcode-and-hacks.md) and [hardcode](../drills/hardcode.md) share G7; they are not a new gate.

G10’s primary row is communication. [voice-and-register](../modules/voice-and-register.md) and [voice](../drills/voice.md) are the register secondary on the same gate.

## Check

Run from this package directory. No extra tooling files. Empty output means the check passed.

```bash
# every ## G heading in hub/gates.md appears as its own id in hub/inventory.md
grep -oE '^## G[0-9]+' hub/gates.md | awk '{print $2}' | while read -r id; do
  grep -Eq "(^|[^0-9])${id}([^0-9]|$)" hub/inventory.md || echo "MISSING_GATE $id"
done

# every module/drill link in hub/inventory.md resolves (strip leading ../)
grep -oE '\((\.\./)?(modules/[^)]+\.md|drills/[^)]+\.md)\)' hub/inventory.md | tr -d '()' | sed 's|^\.\./||' | sort -u | while read -r p; do
  [ -f "$p" ] || echo "MISSING_LINK $p"
done

# every drills/*.md contains Related
find drills -name '*.md' | while read -r f; do
  grep -q 'Related' "$f" || echo "MISSING_RELATED $f"
done

# every modules/*.md contains Related drills
find modules -name '*.md' | while read -r f; do
  grep -q 'Related drills' "$f" || echo "MISSING_RELATED_DRILLS $f"
done

# every .md under the package is reachable from SKILL.md or hub/inventory.md
declare -A seen=()
queue=(SKILL.md hub/inventory.md)
while ((${#queue[@]})); do
  f="${queue[0]}"
  queue=("${queue[@]:1}")
  [[ -n ${seen[$f]:-} ]] && continue
  [[ -f $f ]] || { echo "MISSING_FILE $f"; continue; }
  seen[$f]=1
  while read -r link; do
    link="${link%%#*}"
    [[ -z $link || $link == http* || $link == /* || $link != *.md ]] && continue
    norm=$(realpath -m --relative-base=. "$(dirname "$f")/$link")
    queue+=("$norm")
  done < <(grep -oE '\[[^]]*\]\([^)]+\)' "$f" | sed -E 's/.*\(([^)]+)\).*/\1/')
done
while IFS= read -r md; do
  [[ $md == README.md ]] && continue
  [[ -n ${seen[$md]:-} ]] || echo "ORPHAN $md"
done < <(find . -name '*.md' -printf '%P\n')
```
