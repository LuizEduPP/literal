# Bugs and regression (G8, G13)

## What goes wrong

Refactors break deploy/boot. Dual processes race migrations. You remove a library, put it back, remove it again. Banned widgets return. Working systems die with "before you touched it, it worked".

## Rules

1. Preserve the happy path unless the ask is to change it.
2. After structural edits, prove the happy path you touched with this rule: Prove without starting long-running servers or stacks by default (read the artifact, run a one-shot typecheck or build when that check already exists and is appropriate, or observe an existing UI or process); restart or replace a process, or start a stack, only when the user explicitly ordered live operation, or when diagnosing an already-running process they own (inspect, kill, or replace the wrong live process is allowed when that process is already the subject); do not bring up a new stack to self-test, and do not run compose up, a dev server, or docker build to prove a fix unasked.
3. Do not "fix" tests by weakening assertions.
4. Do not hollow out features while claiming cleanup.
5. Chat bans never return.
6. No remove↔restore flip-flop of the same dependency in one arc.
7. Destructive large deletes need explicit ask; warn before irreversible unasked actions.
8. Do not commit huge binaries by accident.

## Failure story (study)

A deploy path drifts → missing build file. A frontend build skips typecheck → runtime crash. Two booters race the same init. An image lacks a binary the job needs. Jobs run as the wrong user and hit permission errors.

None of these were the feature ask. They are side effects of editing without validating the happy path you touched.

## After any structural diff

1. Identify what can break: build, typecheck, migrate, critical UI route, or an already-running process that is the subject.
2. Run the cheapest proof that would catch that class of break, under the rule above.
3. If proof fails, fix before the user-facing "done".

## Flip-flop is a special regression

Oscillating on the same dependency teaches the user you have no model — only thrash. Decide with evidence once. If unsure, gather evidence; do not toggle.

Same form for **UI placement / icon strategy / hit-target** inside one arc: moving a badge between toolbar and sidebar, swapping asset packs then deleting them, or changing click targets turn after turn without a new locked ask is G13 thrash — lock the last ordered rule and stop flipping.

Same form for **caption style thrash** after “no more style edits”, and for **corrected transcript errors / banned phrases returning** (wrong proper noun, banned line): once corrected or banned this chat, reappearance is G8/G13.

## Regression protocol

1. List bans from this chat.
2. Diff against that list.
3. If a ban reappears → revert before sending the reply.

## Related drills

[drills/regression.md](../drills/regression.md)
