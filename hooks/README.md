# Host hooks

Hard control where the host allows it. Not optional on supported hosts.

**Canonical runtime: Node.js ≥18.** Install pins the absolute `node` path in host settings so agents started from a menu still find it. The Claude skill **frontmatter** uses `node` on PATH (portable when the skill is copied without a re-pin). Without Node: skills install; hooks are skipped (fail-open) with a warning.

Windows: use `install.ps1` (same installer). Hook commands are plain Node invocations.

## What they do

Hooks **reinject the gate card** (`hooks/shared/gate-card.txt`) into the agent on host events. That is how gates bind the agent at runtime: the operating card (G1–G25 summary) is pushed into context — not command classifiers, not reply scanners, not regex deny lists.

Skill modules/drills remain the full training. The card is the hard reminder.

| Host | Registration | Events (all → inject gates) |
| --- | --- | --- |
| Cursor | `~/.cursor/hooks.json` | sessionStart, beforeSubmitPrompt, preCompact, beforeShellExecution, preToolUse (Shell), afterAgentResponse, subagentStop, stop |
| Claude Code | `~/.claude/settings.json` + skill frontmatter | SessionStart, UserPromptSubmit, PreCompact, Stop, PreToolUse (Bash) |
| Codex | `~/.codex/hooks.json` | SessionStart, UserPromptSubmit, PreCompact, Stop, PreToolUse |
| Gemini CLI | `~/.gemini/settings.json` | SessionStart, BeforeTool, AfterAgent |
| GitHub Copilot | `~/.copilot/hooks/literal.json` | sessionStart, preToolUse, agentStop |
| Windsurf | `~/.codeium/windsurf/hooks.json` | `pre_user_prompt`, `post_cascade_response`, `pre_run_command`, `pre_write_code` |
| Cline | Global + project hook dirs (+ `.ps1`) | TaskStart, PreToolUse, Stop |
| Kiro | `~/.kiro/hooks/literal.json` | SessionStart, PreToolUse, Stop |
| Factory Droid | `~/.factory/hooks.json` | SessionStart, Stop, PreToolUse |

OpenCode and other Agent Skills hosts are **skill-only** (not in `HOOK_HOSTS`).

Entry: `hooks/runtime/run.js --host <host> --event <event>` (JSON on stdin).
