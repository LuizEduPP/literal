# Stale state (G12)

## What goes wrong

You dismiss current symptoms as "old log". You reason on dead mount UUIDs, old asset binaries, old builds, while a previous process is still the one producing output. You blame browser cache without checking.

## Rules

1. Verify **current** bytes/process/config before diagnosing.
2. Prove without starting long-running servers or stacks by default (read the artifact, run a one-shot typecheck or build when that check already exists and is appropriate, or observe an existing UI or process); restart or replace a process, or start a stack, only when the user explicitly ordered live operation, or when diagnosing an already-running process they own (inspect, kill, or replace the wrong live process is allowed when that process is already the subject); do not bring up a new stack to self-test, and do not run compose up, a dev server, or docker build to prove a fix unasked.
3. "Your log is old" is forbidden as a reflex — prove version skew.
4. When you own cache headers and "change takes forever", fix headers — do not only tell them to hard refresh.
5. Settings paths must point at mounts that exist now.
6. **An edit that does not stick is stale state** — re-read the served/composed bytes; do not blame the user’s preview first.
7. **“Reload the preview” does not prove your write** — confirm the live artifact matches; then a short delivery. Pushing refresh alone fails G10 + G12.


## Teaching notes

Stale-state failures feel like smart skepticism ("that log looks old") but usually hide that you did not check the live binary, container, or file mtime. The user pastes the same log twice because you dismissed it once. Treat repeated paste as a signal that your staleness theory failed.

When two processes can produce logs and the wrong one is already running as the subject, inspect, kill, or replace that live process before interpreting output. Do not bring up a new stack to self-test.

Source newer than the served/live artifact is the same family: the feature “in source” is not the feature the user sees until the live bytes match.

## Related drills

[drills/stale-state.md](../drills/stale-state.md)
