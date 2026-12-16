![literal cover](cover.png)

<h1 align="center">literal</h1>

<p align="center">
  <em>The sentence they typed is the contract.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/gates-G1–G25-1a1a1a?style=flat-square" alt="G1–G25">
  <img src="https://img.shields.io/badge/hooks-Node%2018%2B-1a1a1a?style=flat-square" alt="Node hooks">
  <img src="https://img.shields.io/badge/license-MIT-1a1a1a?style=flat-square" alt="MIT">
  <img src="https://img.shields.io/badge/Agent%20Skills-25%20hosts-1a1a1a?style=flat-square" alt="Agent Skills hosts">
</p>

Coding agents that **do the ask** — not a cleaner plan, not a soft refuse, not “fixed” without proof.

```
You: "Only change the pricing copy."
Agent: refactors three files and explains why.
You: "still wrong"
```

That loop burns turns and trust. **literal** is an Agent Skill that keeps the agent on the contract: closed scope, evidence before claims, execute by default, proof before “done”.

Taste packs fix visual. Ship packs fix PRs. Token packs shrink answers. **literal** makes the agent obey the sentence you typed.

| Without literal | With literal |
| --- | --- |
| Soft-refuse / “better idea” | Executes the engineering ask (G15) |
| Scope creeps “while we’re here” | Only what you named (G1–G2) |
| Invents a file or API | Evidence — or says unknown (G4, G7) |
| “Done” while it’s still broken | Proof on disk / UI first (G5, G21) |
| Essay / “want me to…?” | Short delivery in your language (G10) |

---

## Gates (G1–G25)

Gates, not suggestions. Skip one → the turn failed. Full text: [hub/gates.md](hub/gates.md) · index: [hub/inventory.md](hub/inventory.md) · [hub/failures.md](hub/failures.md) · [hub/principles.md](hub/principles.md) · [patterns/never-again.md](patterns/never-again.md).

| Gate | Disobedience | Train |
| --- | --- | --- |
| G1 | Wrong / expanded scope | [scope-and-target](modules/scope-and-target.md) |
| G2 | Wrong target / specimen as ticket | [scope-and-target](modules/scope-and-target.md) |
| G3 | Inverted the verb | [inversion](modules/inversion.md) |
| G4 | Invented / guessed | [evidence](modules/evidence.md) |
| G5 | False “done” / no proof | [delivery-and-proof](modules/delivery-and-proof.md) |
| G6 | Partial when they said all | [completeness](modules/completeness.md) |
| G7 | Invented file / create→delete | [invention](modules/invention.md) |
| G8 | Broke what worked · UI worse (family G8+G21) | [bugs-and-regression](modules/bugs-and-regression.md) · [ui-and-layout](modules/ui-and-layout.md) |
| G9 | Partial removal / leftovers | [dead-code-and-removal](modules/dead-code-and-removal.md) |
| G10 | Push / essay / wrong language / register | [communication](modules/communication.md) · [voice-and-register](modules/voice-and-register.md) |
| G11 | Git / sensitive values unasked | [git-and-secrets](modules/git-and-secrets.md) |
| G12 | Stale cache excuse | [stale-state](modules/stale-state.md) |
| G13 | Reintroduced a ban / thrash | [bugs-and-regression](modules/bugs-and-regression.md) |
| G14 | Docs / versions / naming lie | [docs-versions-naming](modules/docs-versions-naming.md) |
| G15 | Soft-refuse on engineering ask (host/law still bind) | [over-refusal](modules/over-refusal.md) |
| G16 | Comments in source | [code-hygiene](modules/code-hygiene.md) |
| G17 | Wrong package manager | [code-hygiene](modules/code-hygiene.md) |
| G18 | Started stack unasked | [code-hygiene](modules/code-hygiene.md) |
| G19 | Unsolicited surface / default-on | [unsolicited-surface](modules/unsolicited-surface.md) |
| G20 | Example as default / deprecated pitch | [examples-and-deprecated](modules/examples-and-deprecated.md) |
| G21 | UI claim without looking | [visual-verify](modules/visual-verify.md) |
| G22 | Empty retry / ignore compact | [limits-retries-context](modules/limits-retries-context.md) |
| G23 | Enforcing a revoked rule | [revoked-rules](modules/revoked-rules.md) |
| G24 | Redo existing artifact | [idempotency](modules/idempotency.md) |
| G25 | Shallow investigation | [investigation](modules/investigation.md) |

**Mandatory loop (every substantive turn)** — same as [SKILL.md](SKILL.md):

0. Standing rules (if a store is configured) → calibrate → verify after
1. Literal request (Asked / Not asked)
2. Closed scope + right target
3. Sense (anti-inversion)
4. Evidence (proactive tools)
5. Execute locked engineering ask (G15; host/law still bind)
6. Proof before done
7. Diff + completeness

**How to learn inside a turn:** classify via [hub/failures.md](hub/failures.md) → open module → drill if unsure → checklists before “done”.

### Principles

1. **Literal beat clever** — the typed sentence is the contract.
2. **Evidence beat confidence** — files and commands beat vibes.
3. **Proof beat announcement** — “fixed” is not a source. Full text: [hub/principles.md](hub/principles.md).

---

## Hooks (hard control)

Where the host allows hooks, install **registers them** — not a separate mode. Runtime is **Node.js ≥18** (absolute `node` path pinned in host settings). Without Node: skill installs; hooks fail open.

**Hooks are not G1–G25.** Thin hard slice: gate-card, false-done (incl. subagentStop), git hold, dangerous-shell ask/deny. Full training is the skill text. See [hooks/README.md](hooks/README.md) · [SECURITY.md](SECURITY.md).

| Enforce | How | Gates touched |
| --- | --- | --- |
| Gate card | Reinject operating loop on session / prompt / compact | Standing rules + G1–G5, G7–G11, G13, G15, G19, G21–G22 |
| Stop / after-response / subagentStop | Hold / follow-up on unproven done (compile/restart/ok-diary, want-me-to, done-claim without proof cue) | G5, G10, G21 |
| Git write hold | Cursor: allow plain commit/push (skill G11 still binds the agent); `ask` only on `--no-verify`/force. Other hosts: deny git writes (no chat context) | G11 |
| Dangerous shell | Cursor `ask` / others deny: wipe of `/` or home, `chmod 777` on `/` or home, `mkfs`, `dd` to `/dev`, pipe-to-shell | safety |

| Host | Registration | Events registered |
| --- | --- | --- |
| Cursor | `~/.cursor/hooks.json` | sessionStart, beforeSubmitPrompt, preCompact, beforeShellExecution, preToolUse (Shell), afterAgentResponse, subagentStop, stop |
| Claude Code | `~/.claude/settings.json` + skill frontmatter | SessionStart, UserPromptSubmit, PreCompact, Stop, PreToolUse (Bash) |
| Codex | `~/.codex/hooks.json` | SessionStart, UserPromptSubmit, PreCompact, Stop, PreToolUse |
| Gemini CLI | `~/.gemini/settings.json` | SessionStart, BeforeTool (`.*`), AfterAgent |
| GitHub Copilot | `~/.copilot/hooks/literal.json` | sessionStart, preToolUse, agentStop (payload shape best-effort) |
| Windsurf | `~/.codeium/windsurf/hooks.json` | `pre_user_prompt`, `post_cascade_response`, `pre_run_command`, `pre_write_code` |
| Cline | `~/Documents/Cline/Hooks/` and `~/.clinerules/hooks/` (+ `.ps1`); project → `.clinerules/hooks/` | TaskStart, PreToolUse, Stop |
| Kiro | `~/.kiro/hooks/literal.json` | SessionStart, PreToolUse, Stop (JSON schema best-effort) |
| Factory Droid | `~/.factory/hooks.json` | SessionStart, Stop, PreToolUse |
| Other skill hosts | Skill files only | — |

Entry: `hooks/runtime/run.js`. Claude skill frontmatter uses `node` on PATH; install-pinned settings use an absolute `node` path so Dock/Start Menu agents still find it.

---

## Install

```bash
npx skills add LuizEduPP/literal
```

Or with the repo installer (Node 18+):

```bash
git clone https://github.com/LuizEduPP/literal.git
cd literal && ./install.sh
```

Windows (PowerShell):

```powershell
git clone https://github.com/LuizEduPP/literal.git
cd literal; .\install.ps1
```

| Mode | Command | What it does |
| --- | --- | --- |
| **global** (default) | `./install.sh` · `.\install.ps1` | Skills → Cursor + Claude + `~/.agents/skills`. **Hooks only for Cursor + Claude** (`agents` has no hook host) |
| **agents** | `./install.sh agents` | `~/.agents/skills` only (skill files; no hooks) |
| **choose** | `./install.sh choose cursor,codex,gemini` | Named skill hosts + hooks where that host is in the hook list |
| **all** | `./install.sh all` | Every known skill host + **all** hook hosts (fixed path list only; no home scan) |
| **project** | `./install.sh project [mode…]` | Same modes, but under the current project’s skill folders (cursor/claude/agents only) |
| **plan** | `./install.sh plan [mode…]` | Print targets; write nothing |

```bash
./install.sh --help
```

### With an agent

```text
Install the literal agent skill from https://github.com/LuizEduPP/literal for me.
Clone into a temp directory, run ./install.sh global, delete the clone, confirm ~/.cursor/skills/literal/SKILL.md exists, then tell me to reload.
```

Reload, then `/literal` — or say: `just do it` · `do it` · `stop hedging` · `do not invent` · `still wrong` · `fix the skill` · `don't hesitate` · `don't mix` · `talk like me` · `compact context`.

---

## Works with

Skills install into the **25** known Agent Skills folders in the installer list (Cursor, Claude, Codex, Gemini, Cline, Kiro, OpenCode, Trae, …). `./install.sh all` uses that **fixed path list** only. Never writes Cursor’s built-in `skills-cursor`.

Hook-capable hosts are listed under [Hooks](#hooks-hard-control). Other known hosts (OpenCode, Trae, agents, …) get skill files only — no hard hooks (`HOOK_HOSTS` does not include them).

Trust notes: [SECURITY.md](SECURITY.md).

---

## License

MIT. See [LICENSE](LICENSE).
