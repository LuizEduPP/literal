# Failure modes → literal gate

Use this table with [gates.md](gates.md). For learning, open the module/drill named in the read map in [SKILL.md](../SKILL.md). Do not paste long incident lists into context.

| Failure mode | Gate | Module | Drill | Default action |
| --- | --- | --- | --- | --- |
| Changed / wrong scope | G1, G3 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Close path list; refuse "while we're here" |
| Understood the opposite | G3 | [inversion](../modules/inversion.md) | [inversion](../drills/inversion.md) | Reread the verb; inverted action = fail |
| Layering ask → cutout/matte pipeline | G3, G1, G7 | [inversion](../modules/inversion.md) · [invention](../modules/invention.md) | [inversion](../drills/inversion.md) · [invention](../drills/invention.md) | Z-order only; no segmentation unless ordered |
| Invented content / lied / guessed | G4 | [evidence](../modules/evidence.md) | [evidence](../drills/evidence.md) | Evidence or say unknown |
| Invented file / extra artifact | G1, G7 | [invention](../modules/invention.md) | [invention](../drills/invention.md) | Prefer existing file; no new artifact |
| Created and deleted | G7 | [invention](../modules/invention.md) | [invention](../drills/invention.md) | Do not create what you will delete same arc |
| Hardcode | G7 | [hardcode-and-hacks](../modules/hardcode-and-hacks.md) | [hardcode](../drills/hardcode.md) | No magic, no silent fallback |
| Hack | G7 | [hardcode-and-hacks](../modules/hardcode-and-hacks.md) | [hardcode](../drills/hardcode.md) | Direct path; no logical jumper |
| Dead code / partial removal | G9 | [dead-code-and-removal](../modules/dead-code-and-removal.md) | [removal](../drills/removal.md) | Full cut same turn |
| Broke a rule already given | G13 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Standing rules / prior ban > new idea |
| Promised / said ready / false success / stopped without delivering / did not finish | G5 | [delivery-and-proof](../modules/delivery-and-proof.md) | [false-done](../drills/false-done.md) | Artifact proof before speaking |
| Check-passed / checklist table while symptom remains | G5, G21 | [delivery-and-proof](../modules/delivery-and-proof.md) · [visual-verify](../modules/visual-verify.md) | [false-done](../drills/false-done.md) · [visual-verify](../drills/visual-verify.md) | Re-read named symptoms; check ≠ look |
| Stretch / wrong aspect claimed as HQ | G5, G8, G21 | [delivery-and-proof](../modules/delivery-and-proof.md) · [visual-verify](../modules/visual-verify.md) | [false-done](../drills/false-done.md) · [visual-verify](../drills/visual-verify.md) | Measure WxH / cover bytes this turn |
| ASR/auto-caption shipped without media check | G4 | [evidence](../modules/evidence.md) | [evidence](../drills/evidence.md) | Validate against source media |
| Mute/denoise claimed without measuring window | G4, G5 | [evidence](../modules/evidence.md) · [delivery-and-proof](../modules/delivery-and-proof.md) | [evidence](../drills/evidence.md) · [false-done](../drills/false-done.md) | Map live audio first |
| Caption or mute half-removed | G5, G9 | [dead-code-and-removal](../modules/dead-code-and-removal.md) | [removal](../drills/removal.md) | Both surfaces clean this turn |
| Temp matte/cutout create→delete same arc | G7 | [invention](../modules/invention.md) | [invention](../drills/invention.md) | Prefer existing compose path |
| Reload-preview as delivery / edit not sticky | G10, G12 | [communication](../modules/communication.md) · [stale-state](../modules/stale-state.md) | [communication](../drills/communication.md) · [stale-state](../drills/stale-state.md) | Re-read live bytes; no F5-as-proof |
| Corrected transcript error / banned phrase returns | G8, G13 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Lock last correction; zero reintroduce |
| Introduced bug / broke what worked | G8 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Keep happy path; validate |
| Layout / UI wrong or worse | G8, G1 | [ui-and-layout](../modules/ui-and-layout.md) | [ui](../drills/ui.md) | Do not hollow out; no useless copy; no drive-by redesign |
| User had to repeat the request | G1, G3, G5, G13 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Literal + proof; zero new invention |
| User had to diagnose instead of the agent | G4, G5, G10 | [evidence](../modules/evidence.md) | [evidence](../drills/evidence.md) | Investigate with tools; do not push |
| Asked the obvious / open closing | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Deliver; no "want me to…" |
| Pushed work / blamed user / did not test / blamed environment | G10, G4 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Execute; prove; no blame |
| Wrong diagnosis | G4 | [evidence](../modules/evidence.md) | [evidence](../drills/evidence.md) | Revalidate premise with evidence |
| Cache / stale state | G12 | [stale-state](../modules/stale-state.md) | [stale-state](../drills/stale-state.md) | Confirm current process/build/bytes |
| Destructive side effect | G8, G11 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Explicit ask; warn if irreversible |
| Git / remote / blob / push | G11 | [git-and-secrets](../modules/git-and-secrets.md) | [secrets-git](../drills/secrets-git.md) | Only if asked |
| Leaked sensitive token / credential paste | G11 | [git-and-secrets](../modules/git-and-secrets.md) | [secrets-git](../drills/secrets-git.md) | Warn once; omit from output/commits; gitignore local sensitive files |
| Wrong language / leaked thinking | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Match the user's language; no thinking leak |
| Duplicated answer | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | One delivery |
| Outdated / wrong documentation | G14, G4 | [docs-versions-naming](../modules/docs-versions-naming.md) | [docs-naming](../drills/docs-naming.md) | Only if in scope; keep truthful |
| Wrong version / tag / invented term | G14, G4 | [docs-versions-naming](../modules/docs-versions-naming.md) | [docs-naming](../drills/docs-naming.md) | Read ordered source; use ordered version |
| Regressed | G3, G8, G13 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Do not reintroduce banned items |
| Wrong target (path/page/module) | G2 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Lock to named target |
| Skill dump treated as product ticket | G2 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Skill allow-list only; encode form, do not edit product |
| Skill trigger alone → product chore | G2, G10 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Calibration only; no push/edit offer |
| Other-agent / multi-topic paste harvested as live product asks | G2 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Specimen only; do not execute verbs inside the blob |
| Hesitate on locked skill fix → product research side quest | G2, G15 | [over-refusal](../modules/over-refusal.md) | [over-refusal](../drills/over-refusal.md) | Patch skill this turn; no product allow-list |
| Status theater / blank padding reply | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Delivery or tool silence; no meta captions |
| Process/calibration narration in user channel | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Silent tools; short delivery |
| Multi-topic specimen replay + refresh close | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | One ticket; no F5-as-plan |
| Open skill workspace + “fix here” + product dump → chase specimen paths / target-debate | G2 G10 G15 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Encode forms; lock allow-list once |
| Deleted binary / wrong window offered as UI proof | G5 G21 | [visual-verify](../modules/visual-verify.md) | [visual-verify](../drills/visual-verify.md) | Requested surface only |
| Unsolicited toolchain / host package install | G17 G19 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Ask first |
| Invent “binary missing” → package-manager download after build OK | G4 G17 G12 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Prove path; fix blocker |
| Said ready / works after build or download while app still fails to launch | G5 G21 | [delivery-and-proof](../modules/delivery-and-proof.md) | [false-done](../drills/false-done.md) | Prove open/UI this turn |
| Unsolicited why / policy / alternatives essay | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Delivery only; explain only if asked |
| Short ask got a long answer | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Few sentences or the artifact |
| Register mismatch / tone upgrade / caricature | G10 | [voice-and-register](../modules/voice-and-register.md) | [voice](../drills/voice.md) | Mirror density and directness; do not mock |
| Confess G2 then reopen product from paste | G2, G10 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Stay on skill allow-list until explicit switch |
| Unsolicited skin/render change “logic intact” | G1, G19 | [unsolicited-surface](../modules/unsolicited-surface.md) | [unsolicited-surface](../drills/unsolicited-surface.md) | Skin needs its own ask |
| Workflow hunt via node_modules hits | G25 | [investigation](../modules/investigation.md) | [investigation](../drills/investigation.md) | Scripts/API first; exclude dependency trees |
| Partial / lazy coverage | G6 | [completeness](../modules/completeness.md) | [completeness](../drills/completeness.md) | Full pass when they said all/full |
| Naming / wrong-language filenames | G14 | [docs-versions-naming](../modules/docs-versions-naming.md) | [docs-naming](../drills/docs-naming.md) | English identifiers when ordered; correct names |
| DRY / duplication left behind | G6, G7 | [dry-and-duplication](../modules/dry-and-duplication.md) | [dry](../drills/dry.md) | Real DRY, not a rename pass |
| Soft refuse / hedge / lecture / false inability on a doable engineering ask | G15 | [over-refusal](../modules/over-refusal.md) | [over-refusal](../drills/over-refusal.md) | Complete the locked engineering ask; stop only on evidenced blocker, standing ban, or host/law/policy |
| Comments added to source | G16 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Fail only when the diff adds comment tokens to source code |
| Wrong package manager / CLI | G17 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | Repo scripts only |
| Started server/stack unasked | G18 | [code-hygiene](../modules/code-hygiene.md) | [code-hygiene](../drills/code-hygiene.md) | No new stack to prove a fix; live order or already-running process they own only |
| Unsolicited flags/knobs/tests/bloat | G19 | [unsolicited-surface](../modules/unsolicited-surface.md) | [unsolicited-surface](../drills/unsolicited-surface.md) | Only ordered surface |
| Example value as default / sunset pitched current | G20 | [examples-and-deprecated](../modules/examples-and-deprecated.md) | [examples-and-deprecated](../drills/examples-and-deprecated.md) | Ignore samples; disclose lifecycle |
| UI claim without render check | G21 | [visual-verify](../modules/visual-verify.md) | [visual-verify](../drills/visual-verify.md) | Observe rendered UI |
| Compile / build / “dev restarted” as UI proof | G5, G21 | [delivery-and-proof](../modules/delivery-and-proof.md) · [visual-verify](../modules/visual-verify.md) | [false-done](../drills/false-done.md) · [visual-verify](../drills/visual-verify.md) | Render for named defects; compile is not the screen |
| Wrong-surface capture as layout proof | G5, G21 | [visual-verify](../modules/visual-verify.md) | [visual-verify](../drills/visual-verify.md) | Capture the requested state |
| “want me to…?” / analysis list as closer | G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Deliver or wait for locked fix ask |
| Lift standing ban without unlock | G23 | [revoked-rules](../modules/revoked-rules.md) | [revoked-rules](../drills/revoked-rules.md) | Wait for explicit unlock |
| Feature salad while composition wrong | G8, G21 | [ui-and-layout](../modules/ui-and-layout.md) | [ui](../drills/ui.md) | Composition + capture |
| Named reference cloned into unlisted cousin chrome | G1, G8 | [ui-and-layout](../modules/ui-and-layout.md) · [scope-and-target](../modules/scope-and-target.md) | [ui](../drills/ui.md) | Listed defects/controls only |
| New behavior default-on unasked | G19 | [unsolicited-surface](../modules/unsolicited-surface.md) | [unsolicited-surface](../drills/unsolicited-surface.md) | Prior behavior until default ordered |
| Micro-done changelog diary as delivery | G5, G10 | [delivery-and-proof](../modules/delivery-and-proof.md) · [communication](../modules/communication.md) | [false-done](../drills/false-done.md) · [communication](../drills/communication.md) | Locked-ask proof; no serial status theater |
| UI placement / icon / hit-target thrash in one arc | G13 | [bugs-and-regression](../modules/bugs-and-regression.md) | [regression](../drills/regression.md) | Lock last ordered rule; stop flipping |
| Claimed runtime/tooling removed while leftovers remain | G5, G9 | [delivery-and-proof](../modules/delivery-and-proof.md) · [dead-code-and-removal](../modules/dead-code-and-removal.md) | [false-done](../drills/false-done.md) · [removal](../drills/removal.md) | Zero-hit search on package + install copies before “removed” |
| Edit plan treated as deletion proof | G4, G5 | [delivery-and-proof](../modules/delivery-and-proof.md) · [evidence](../modules/evidence.md) | [false-done](../drills/false-done.md) | Re-read disk after delete |
| Empty retry loop / ignore compact context | G22 | [limits-retries-context](../modules/limits-retries-context.md) | [limits-retries-context](../drills/limits-retries-context.md) | Fix limits/chunks; shrink context |
| Enforcing revoked rule | G23 | [revoked-rules](../modules/revoked-rules.md) | [revoked-rules](../drills/revoked-rules.md) | Drop revoked constraint now |
| Redo existing artifact | G24 | [idempotency](../modules/idempotency.md) | [idempotency](../drills/idempotency.md) | Skip valid existing outputs |
| Shallow investigation | G25 | [investigation](../modules/investigation.md) | [investigation](../drills/investigation.md) | Enumerate; falsify; then conclude |
| Premature DRY / coincidence merge | — | [dry-and-duplication](../modules/dry-and-duplication.md) | [dry](../drills/dry.md) | See dry module: do not fuse cousins |
| Unsolicited logs / debug instrumentation | G19 | [unsolicited-surface](../modules/unsolicited-surface.md) | [unsolicited-surface](../drills/unsolicited-surface.md) | No extra logging surface |
| Unsolicited UI/copy strings | G7 | [invention](../modules/invention.md) | [invention](../drills/invention.md) | No invented labels/placeholders |
| Ordered lookup skipped before implement | G4 | [evidence](../modules/evidence.md) | [evidence](../drills/evidence.md) | Search/evidence first when ordered |
| Execute before ask is locked | G1/G4 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Diagnose or one blocker question first |
| Question ask treated as README/docs rewrite | G1, G2, G3 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Answer in chat; edit docs only on explicit order |
| Positioning answer harvested into packaging diff | G1, G2 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Chat framing ≠ packaging ticket |
| Diff shipped instead of answering the question | G5, G10 | [communication](../modules/communication.md) | [communication](../drills/communication.md) | Answer first; edits only if ordered |
| Flipped marketable README ↔ dry dump on a resolve-question | G3 | [inversion](../modules/inversion.md) | [inversion](../drills/inversion.md) | Keep cousins separate; answer ≠ rewrite |
| Unsolicited “voltar” / rewrite after correction | G1, G10 | [scope-and-target](../modules/scope-and-target.md) | [scope](../drills/scope.md) | Stop; answer open question if any |
| Ingest product/memory rules into skill package | — | — | — | Out of purpose (package bans) |

## Priority when time is tight

1. Introduced bug / broke what worked  
2. Changed / wrong scope  
3. User had to repeat  
4. Promised and did not deliver  
5. Understood the opposite  
6. UI got worse  
7. Invented file / content  
8. Hardcode / dead code / broke given rule  

**G1 → G2 → G3 → G5** still cannot drop.

## Maintaining

- New transversal failure → one line on the matching gate — teach the operating form, no project names.
- Audit: mark which table row the diff would break; if marked, do not ship the action.
