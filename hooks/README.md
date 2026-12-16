# Host hooks (G1–G25)

Every gate G1–G25 is bound on every hook-capable host. Catalog: [shared/gates.json](shared/gates.json).

## How binding works

| Channel | Gates | Mechanism |
| --- | --- | --- |
| stop / agentStop / AfterAgent / TaskComplete | **G1–G25** | Cursor: `followup_message` once + `type:prompt` judge (`loop_limit` 5; deny ignored). Other hosts: context / block / agent inject |
| prompt submit | G1–G4, G15, G23 | Context inject + soft `type: prompt` judge (default ok:true) where supported |
| shell / PreToolUse Bash|Execute | G7, G11, G17, G18 | Context + soft prompt judge (default ok:true; fail only clear G11/G18/wipe) |
| edit / Write|Edit | G1, G7–G9, G13–G14, G16, G19–G20, G24 | Context + soft prompt judge (default ok:true) |
| compact | G22 | Context keep reminder |
| session start | all via card + session channel | additionalContext / agent_message |
| Tab / observational | channel ids | Cursor Tab + afterResponse/Thought registered; empty payload (no wall spam) |

Entry: `hooks/runtime/run.js --host <host> --event <event>` (JSON on stdin). No reply-text regex classifiers.

## Hosts

Cursor (full surface incl. Tab), Claude Code (~30 events + skill frontmatter), Codex, Gemini CLI, Copilot, Windsurf, Cline, Kiro, Factory Droid.

Install registers hooks when the target is a hook host. Other Agent Skills hosts stay skill-file only.
