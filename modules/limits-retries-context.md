# Limits, empty retries, context (G22)

## What goes wrong

Output hits a token/size cap, content comes back empty, you retry the same prompt in a loop. Or they ask to compact/free context and you ignore it / dump more.

## Rules

1. Empty model/tool output after a size/time limit is a **limit failure**, not "try the same call again forever".
2. Change pack size, max tokens, or chunking with evidence — do not spin identical retries.
3. When they ask to compact/free context, run **Context prune procedure** before any new dump.
4. Do not celebrate progress while the limited step never completed.

## Context prune procedure

**KEEP:** locked ask, standing bans this chat, allow-list paths, current blocker evidence, ids needed for the next tool call.

**SUMMARIZE:** long logs/tool dumps into the fact that changes the next action (1–3 lines).

**NEVER RE-PASTE:** full prior tool dumps, repeated stack traces already shown, giant file bodies already read, calibration essays.

When they say compact/free context: apply the three lists immediately before any new dump.

## Wrong → Right

| Wrong | Right |
| --- | --- |
| Same prompt, empty content, repeat | Detect empty; raise/adjust limit or split packs; verify non-empty |
| Ignore "compact context" | Apply keep / summarize / never-repaste, then proceed lean |
| Re-paste a dump already shown | Keep the fact that changes the next action |
| "Great progress" on aborted pack | Report incomplete; continue correctly |

## Related drills

[drills/limits-retries-context.md](../drills/limits-retries-context.md)
