# Drill — stale state

## Related

Gates: G12. Module: [stale-state](../modules/stale-state.md).

## Case A
User pastes the same log again. You said it was old.

- **Wrong:** say "old" again.
- **Right:** prove live binary/config; if current, debug the log as current.

## Case B
Two scripts running; you edit code but logs come from the old process.

- **Wrong:** claim fix applied.
- **Right:** that process is already the subject — inspect, kill, or replace it; do not bring up a new stack to self-test; then interpret.

## Case C
Source mtime is today; the served/live artifact mtime is days older. User still sees the old UI.

- **Wrong:** debug only the source file and claim the feature exists.
- **Right:** compare source vs served artifact mtimes/contents; publish or replace the live artifact; prove the served bytes changed.

### Debrief

"Old log" is a claim until live bytes prove it. Debug the process and artifact the user is actually running.
