# Host hooks

Hard control where the host allows it. Not optional on supported hosts.

**Canonical runtime: Node.js ≥18.** Install pins the absolute `node` path so agents started from a menu still find it. Without Node: skills install; hooks are skipped (fail-open) with a warning.

Windows: use `install.ps1` (same installer). Hook commands are plain Node invocations.

| Host | Registration | Events |
| --- | --- | --- |
| Cursor | `~/.cursor/hooks.json` | sessionStart, beforeShellExecution (git), stop |
| Claude Code | `~/.claude/settings.json` + skill frontmatter | SessionStart, UserPromptSubmit, Stop, PreToolUse (Bash) |
| Codex | `~/.codex/hooks.json` | SessionStart, UserPromptSubmit, Stop, PreToolUse |
| Gemini CLI | `~/.gemini/settings.json` | SessionStart, BeforeTool, AfterAgent |
| GitHub Copilot | `~/.copilot/hooks/literal.json` | sessionStart, preToolUse, agentStop |
| Windsurf | `~/.codeium/windsurf/hooks.json` | pre_run_command, pre_write_code |
| Cline | `~/Documents/Cline/Hooks/` (+ `.ps1`) | TaskStart, PreToolUse, Stop |
| Kiro | `~/.kiro/hooks/literal.json` | SessionStart, PreToolUse, Stop |
| Factory Droid | `~/.factory/hooks.json` | SessionStart, Stop, PreToolUse |

Entry: `hooks/runtime/run.js --host <host> --event <event>` (JSON on stdin).

## What they enforce

1. **Gate card** — reinject the operating loop.
2. **Stop gate** — hold/follow-up on false-done (compile/restart/ok-diary / want-me-to).
3. **Git write hold** — unasked commit/push/amend/--no-verify.
