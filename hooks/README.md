# Host hooks

Hard control where the host allows it. Not optional on supported hosts.

**Canonical runtime: Node.js ≥18.** Install pins the absolute `node` path in host settings so agents started from a menu still find it. The Claude skill **frontmatter** uses `node` on PATH (portable when the skill is copied without a re-pin). Without Node: skills install; hooks are skipped (fail-open) with a warning.

Windows: use `install.ps1` (same installer). Hook commands are plain Node invocations.

**Hooks ≠ G1–G25.** Runtime enforces only: gate-card inject, false-done stop/follow-up (incl. subagentStop), git write hold, dangerous-shell ask/deny. Everything else is skill training ([hub/gates.md](../hub/gates.md)).

| Host | Registration | Events |
| --- | --- | --- |
| Cursor | `~/.cursor/hooks.json` | sessionStart, beforeSubmitPrompt, preCompact, beforeShellExecution (git/rm/chmod/mkfs/dd/curl|wget), preToolUse (Shell), afterAgentResponse, subagentStop, stop |
| Claude Code | `~/.claude/settings.json` + skill frontmatter | SessionStart, UserPromptSubmit, PreCompact, Stop, PreToolUse (Bash) |
| Codex | `~/.codex/hooks.json` | SessionStart, UserPromptSubmit, PreCompact, Stop, PreToolUse |
| Gemini CLI | `~/.gemini/settings.json` | SessionStart, BeforeTool (`.*` matcher — tool names vary), AfterAgent (= stop) |
| GitHub Copilot | `~/.copilot/hooks/literal.json` | sessionStart, preToolUse, agentStop — **payload shape assumed; verify against Copilot docs** |
| Windsurf | `~/.codeium/windsurf/hooks.json` | `pre_user_prompt`, `post_cascade_response`, `pre_run_command`, `pre_write_code` (Cascade has **no** SessionStart/Stop) |
| Cline | Global: `~/Documents/Cline/Hooks/` **and** `~/.clinerules/hooks/`; project: `.clinerules/hooks/` (+ `.ps1`) | TaskStart, PreToolUse, Stop |
| Kiro | `~/.kiro/hooks/literal.json` | SessionStart, PreToolUse, Stop — **JSON schema best-effort; not validated against an official schema** |
| Factory Droid | `~/.factory/hooks.json` | SessionStart, Stop, PreToolUse |

OpenCode, Continue, and other Agent Skills hosts are **skill-only** (not in `HOOK_HOSTS`).

Entry: `hooks/runtime/run.js --host <host> --event <event>` (JSON on stdin).

## What they enforce

1. **Gate card** (`hooks/shared/gate-card.txt`) — reinject standing-rules + operating loop.
2. **Stop / after-response / subagentStop** — hold/follow-up on false-done (compile/restart/ok-diary / want-me-to) → G5/G21.
3. **Git write hold** — G11. Cursor: allow plain commit/push; `ask` on `--no-verify` / force. Other hosts: deny commit/push/amend/--no-verify. Skill G11 still forbids unasked writes.
4. **Dangerous shell** — Cursor `ask` (other hosts deny) on `rm -rf` targeting `/` or `~`, `chmod 777` on `/`|`~`, `mkfs`, `dd` to `/dev`, `curl|sh` / `wget|sh`.
