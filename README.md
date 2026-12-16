![literal cover](cover.png)

<h1 align="center">literal</h1>

<p align="center">
  <em>The sentence they typed is the contract.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/gates-G1–G25-1a1a1a?style=flat-square" alt="G1–G25">
  <img src="https://img.shields.io/badge/license-MIT-1a1a1a?style=flat-square" alt="MIT">
  <img src="https://img.shields.io/badge/Agent%20Skills-25%2B%20hosts-1a1a1a?style=flat-square" alt="Agent Skills hosts">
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
| Soft-refuse / “better idea” | Executes the ask |
| Scope creeps “while we’re here” | Only what you named |
| Invents a file or API | Evidence — or says unknown |
| “Done” while it’s still broken | Proof on disk / UI first |
| Essay / “want me to…?” | Short delivery in your language |

Works on Cursor, Claude Code, Codex, Cline, OpenCode, Gemini, Grok, Kiro, Trae, and 25+ Agent Skills hosts.

---

## Install

```bash
npx skills add LuizEduPP/literal
```

Or with the repo installer:

```bash
git clone https://github.com/LuizEduPP/literal.git
cd literal && ./install.sh
```

| Mode | Command | Installs |
| --- | --- | --- |
| **global** (default) | `./install.sh` | Cursor + Claude + agents |
| **agents** | `./install.sh agents` | `~/.agents/skills` only |
| **choose** | `./install.sh choose` · `choose cursor,gemini` | Pick hosts |
| **all** | `./install.sh all` | Every known host + discover |

```bash
./install.sh plan
./install.sh plan all
./install.sh --help
```

### With an agent

```text
Install the literal agent skill from https://github.com/LuizEduPP/literal for me.
Clone into a temp directory, run ./install.sh all, delete the clone, confirm ~/.cursor/skills/literal/SKILL.md exists, then tell me to reload.
```

Reload, then `/literal` — or say `don't refuse` · `still wrong` · `do not invent`.

---

## Works with

| Host | Skills folder |
| --- | --- |
| Cursor / Grok Build | `~/.cursor/skills` |
| Claude Code | `~/.claude/skills` |
| Codex / agents | `~/.agents/skills` · `~/.codex/skills` |
| Cline · CodeBuddy · Codeg | `~/.cline/skills` · `~/.codebuddy/skills` · `~/.codeg/skills` |
| Gemini · Grok · Hermes | `~/.gemini/skills` · `~/.grok/skills` · `~/.hermes/skills` |
| Kimi · Kiro · LM Studio | `~/.kimi-code/skills` · `~/.kiro/skills` · `~/.lmstudio/skills` |
| OpenClaw · OpenCode · Pi | `~/.openclaw/skills` · `~/.opencode/skills` · `~/.pi/agent/skills` |
| Qoder · Trae · ZCode · AO | `~/.qoder/skills` · `~/.trae/skills` · `~/.zcode/skills` · `~/.ao/data/skills` |

`./install.sh all` also discovers other `*/skills` under `$HOME`. Never writes Cursor’s built-in `skills-cursor`.

---

## How it works

Under the hood: twenty-five **gates** (G1–G25). Skip one → the turn failed.

1. Classify — [hub/failures.md](hub/failures.md)
2. Open the [module](modules/)
3. Run a [drill](drills/) if unsure
4. Pass a [checklist](checklists/) before “done”

[Inventory](hub/inventory.md) · [Gates](hub/gates.md) · [Principles](hub/principles.md)

1. **Literal beat clever** — the typed sentence is the contract.
2. **Evidence beat confidence** — files and commands beat vibes.
3. **Proof beat announcement** — “fixed” is not a source.

---

## License

MIT. See [LICENSE](LICENSE).
