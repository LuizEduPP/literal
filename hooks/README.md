# Host hooks

Hard control where the host allows it. Not optional on supported hosts.

**Canonical runtime: Node.js ≥18.** Install pins the absolute `node` path in host settings so agents started from a menu still find it. The Claude skill **frontmatter** uses `node` on PATH (portable when the skill is copied without a re-pin). Without Node: skills install; hooks are skipped (fail-open) with a warning.

Windows: use `install.ps1` (same installer). Hook commands are plain Node invocations.

**Hooks ≠ G1–G25.** Runtime enforces only: gate-card inject, false-done stop/follow-up, unasked git write hold. Everything else is skill training ([hub/gates.md](../hub/gates.md)).

| Host | Registration | Events |
| --- | --- | --- |
| Cursor | `~/.cursor/hooks.json` | sessionStart, beforeShellExecution (git), stop |
| Claude Code | `~/.claude/settings.json` + skill frontmatter | SessionStart, UserPromptSubmit, Stop, PreToolUse (Bash) |
| Codex | `~/.codex/hooks.json` | SessionStart, UserPromptSubmit, Stop, PreToolUse |
| Gemini CLI | `~/.gemini/settings.json` | SessionStart, BeforeTool (`.*` matcher — tool names vary), AfterAgent (= stop) |
| GitHub Copilot | `~/.copilot/hooks/literal.json` | sessionStart, preToolUse, agentStop — **payload shape assumed; verify against Copilot docs** |
| Windsurf | `~/.codeium/windsurf/hooks.json` | `pre_user_prompt` (card best-effort), `post_cascade_response` (false-done; async), `pre_run_command` / `pre_write_code` (git). Cascade has **no** SessionStart/Stop |
| Cline | Global: `~/Documents/Cline/Hooks/` **and** `~/.clinerules/hooks/`; project: `.clinerules/hooks/` (+ `.ps1`) | TaskStart, PreToolUse, Stop |
| Kiro | `~/.kiro/hooks/literal.json` | SessionStart, PreToolUse, Stop — **JSON schema best-effort; not validated against an official schema** |
| Factory Droid | `~/.factory/hooks.json` | SessionStart, Stop, PreToolUse |

OpenCode, Continue, and other Agent Skills hosts are **skill-only** (not in `HOOK_HOSTS`).

Entry: `hooks/runtime/run.js --host <host> --event <event>` (JSON on stdin).

## What they enforce

1. **Gate card** (`hooks/shared/gate-card.txt`) — reinject the operating loop (G# labels; not full hub).
2. **Stop gate** — hold/follow-up on false-done (compile/restart/ok-diary / want-me-to) → G5/G21.
3. **Git write hold** — G11. Cursor: allow plain commit/push (hook has no chat context; `ask` was rejecting explicit agent orders); still `ask` on `--no-verify` / force. Other hosts: deny commit/push/amend/--no-verify. Skill G11 still forbids unasked writes.
