"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const LITERAL_MARK = "literal/hooks/";

function home(...parts) {
  return path.join(os.homedir(), ...parts);
}

function loadsLenient(text) {
  const t = String(text || "").trim();
  if (!t) return {};
  try {
    return JSON.parse(t);
  } catch {
    const fixed = t.replace(/,(\s*[}\]])/g, "$1");
    return JSON.parse(fixed);
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function isLiteralCmd(cmd) {
  return typeof cmd === "string" && cmd.replace(/\\/g, "/").includes(LITERAL_MARK);
}

function hookCmd(nodeBin, skillDir, host, event) {
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  return `${quote(nodeBin)} ${quote(run)} --host ${host} --event ${event}`;
}

function quote(p) {
  if (process.platform === "win32") {
    return `"${String(p).replace(/"/g, '\\"')}"`;
  }
  if (/[\s'"\\$`]/.test(p)) return `'${String(p).replace(/'/g, `'\\''`)}'`;
  return String(p);
}

function filterCursorEntries(entries) {
  return (Array.isArray(entries) ? entries : []).filter(
    (e) => !(e && typeof e === "object" && isLiteralCmd(e.command))
  );
}

function stripClaudeBlocks(entries) {
  const kept = [];
  for (const item of Array.isArray(entries) ? entries : []) {
    if (!item || typeof item !== "object") {
      kept.push(item);
      continue;
    }
    const inner = item.hooks;
    if (!Array.isArray(inner)) {
      kept.push(item);
      continue;
    }
    const cleaned = inner.filter((h) => !(h && isLiteralCmd(h.command)));
    if (!cleaned.length) continue;
    kept.push({ ...item, hooks: cleaned });
  }
  return kept;
}

function putClaudeEvent(hooks, event, command, matcher) {
  const entries = stripClaudeBlocks(hooks[event]);
  const block = { hooks: [{ type: "command", command }] };
  if (matcher) block.matcher = matcher;
  entries.push(block);
  hooks[event] = entries;
}

function registerCursor({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".cursor", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { version: 1, hooks: {} };
  data.version = data.version || 1;
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  const put = (event, eventName, extra) => {
    const entries = filterCursorEntries(hooks[event]);
    entries.push({ command: hookCmd(nodeBin, skillDir, "cursor", eventName), ...extra });
    hooks[event] = entries;
  };
  put("sessionStart", "session-start");
  put("beforeSubmitPrompt", "before-submit-prompt");
  put("preCompact", "pre-compact");
  put("beforeShellExecution", "before-shell", {
    matcher: "\\brm\\b|chmod|mkfs|\\bdd\\b|curl|wget|git\\s+[^-]*--no-verify|git\\s+.*\\s(-f|--force)\\b",
  });
  put("preToolUse", "pre-tool-use", { matcher: "Shell" });
  put("afterAgentResponse", "after-agent-response");
  put("subagentStop", "subagent-stop", { loop_limit: 3 });
  put("stop", "stop");
  if (plan) {
    console.log(`plan cursor hooks -> ${file}`);
    return;
  }
  writeJson(file, data);
  console.log(`registered cursor hooks -> ${file}`);
}

function registerClaude({ skillDir, nodeBin, settings, plan }) {
  const file = settings || home(".claude", "settings.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : {};
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  putClaudeEvent(hooks, "SessionStart", hookCmd(nodeBin, skillDir, "claude", "session-start"));
  putClaudeEvent(hooks, "UserPromptSubmit", hookCmd(nodeBin, skillDir, "claude", "prompt-submit"));
  putClaudeEvent(hooks, "PreCompact", hookCmd(nodeBin, skillDir, "claude", "pre-compact"));
  putClaudeEvent(hooks, "Stop", hookCmd(nodeBin, skillDir, "claude", "stop"));
  putClaudeEvent(hooks, "PreToolUse", hookCmd(nodeBin, skillDir, "claude", "pre-bash"), "Bash");
  if (plan) {
    console.log(`plan claude hooks -> ${file}`);
    return;
  }
  writeJson(file, data);
  console.log(`registered claude hooks -> ${file}`);
}

function registerCodex({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".codex", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { hooks: {} };
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  putClaudeEvent(hooks, "SessionStart", hookCmd(nodeBin, skillDir, "codex", "session-start"));
  putClaudeEvent(hooks, "UserPromptSubmit", hookCmd(nodeBin, skillDir, "codex", "prompt-submit"));
  putClaudeEvent(hooks, "PreCompact", hookCmd(nodeBin, skillDir, "codex", "pre-compact"));
  putClaudeEvent(hooks, "Stop", hookCmd(nodeBin, skillDir, "codex", "stop"));
  putClaudeEvent(hooks, "PreToolUse", hookCmd(nodeBin, skillDir, "codex", "pre-bash"), "Bash");
  if (plan) {
    console.log(`plan codex hooks -> ${file}`);
    return;
  }
  writeJson(file, data);
  console.log(`registered codex hooks -> ${file}`);
}

function registerGemini({ skillDir, nodeBin, settings, plan }) {
  const file = settings || home(".gemini", "settings.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : {};
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  putClaudeEvent(hooks, "SessionStart", hookCmd(nodeBin, skillDir, "gemini", "session-start"));
  putClaudeEvent(hooks, "BeforeTool", hookCmd(nodeBin, skillDir, "gemini", "before-tool"), ".*");
  putClaudeEvent(hooks, "AfterAgent", hookCmd(nodeBin, skillDir, "gemini", "after-agent"));
  if (plan) {
    console.log(`plan gemini hooks -> ${file}`);
    return;
  }
  writeJson(file, data);
  console.log(`registered gemini hooks -> ${file}`);
}

function registerCopilot({ skillDir, nodeBin, hooksDir, plan }) {
  const dir = hooksDir || home(".copilot", "hooks");
  const file = path.join(dir, "literal.json");
  const payload = {
    version: 1,
    name: "literal",
    hooks: {
      sessionStart: [{ type: "command", command: hookCmd(nodeBin, skillDir, "copilot", "session-start") }],
      preToolUse: [
        {
          type: "command",
          command: hookCmd(nodeBin, skillDir, "copilot", "pre-bash"),
          matcher: "shell|bash|Shell",
        },
      ],
      agentStop: [{ type: "command", command: hookCmd(nodeBin, skillDir, "copilot", "stop") }],
    },
  };
  if (plan) {
    console.log(`plan copilot hooks -> ${file}`);
    return;
  }
  writeJson(file, payload);
  console.log(`registered copilot hooks -> ${file}`);
}

function registerWindsurf({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".codeium", "windsurf", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { hooks: {} };
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  const put = (event, eventName) => {
    const prev = Array.isArray(hooks[event]) ? hooks[event] : [];
    const kept = prev.filter((e) => !(e && isLiteralCmd(e.command)));
    kept.push({ command: hookCmd(nodeBin, skillDir, "windsurf", eventName), show_output: false });
    hooks[event] = kept;
  };
  put("pre_user_prompt", "pre-user-prompt");
  put("post_cascade_response", "post-cascade-response");
  put("pre_run_command", "pre-run-command");
  put("pre_write_code", "pre-write-code");
  if (plan) {
    console.log(`plan windsurf hooks -> ${file}`);
    return;
  }
  writeJson(file, data);
  console.log(`registered windsurf hooks -> ${file}`);
}

function writeExecWrapper(file, body) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body, { encoding: "utf8", mode: 0o755 });
}

function registerCline({ skillDir, nodeBin, hooksDir, plan }) {
  const dirs = hooksDir
    ? [hooksDir]
    : [home("Documents", "Cline", "Hooks"), home(".clinerules", "hooks")];
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const sh = `#!/usr/bin/env bash\nexec ${quote(nodeBin)} ${quote(run)} --host cline --event "$1"\n`;
  const ps1 = `param([string]$EventName)\n& ${quote(nodeBin)} ${quote(run)} --host cline --event $EventName\n`;
  if (plan) {
    console.log(`plan cline hooks -> ${dirs.join(", ")}`);
    return;
  }
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
    for (const ev of ["TaskStart", "PreToolUse", "Stop"]) {
      const map = { TaskStart: "task-start", PreToolUse: "pre-tool-use", Stop: "stop" };
      writeExecWrapper(path.join(dir, ev), sh.replace("$1", map[ev]));
      writeExecWrapper(path.join(dir, `${ev}.ps1`), ps1.replace("$EventName", map[ev]));
    }
    console.log(`registered cline hooks -> ${dir}`);
  }
}

function registerKiro({ skillDir, nodeBin, hooksDir, plan }) {
  const dir = hooksDir || home(".kiro", "hooks");
  const file = path.join(dir, "literal.json");
  const payload = {
    version: "v1",
    name: "literal",
    hooks: [
      {
        event: "PreToolUse",
        matcher: "shell",
        command: hookCmd(nodeBin, skillDir, "kiro", "pre-bash"),
      },
      {
        event: "SessionStart",
        command: hookCmd(nodeBin, skillDir, "kiro", "session-start"),
      },
      {
        event: "Stop",
        command: hookCmd(nodeBin, skillDir, "kiro", "stop"),
      },
    ],
  };
  if (plan) {
    console.log(`plan kiro hooks -> ${file}`);
    return;
  }
  writeJson(file, payload);
  console.log(`registered kiro hooks -> ${file}`);
}

function registerFactory({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".factory", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { hooks: {} };
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  putClaudeEvent(hooks, "SessionStart", hookCmd(nodeBin, skillDir, "factory", "session-start"));
  putClaudeEvent(hooks, "Stop", hookCmd(nodeBin, skillDir, "factory", "stop"));
  putClaudeEvent(hooks, "PreToolUse", hookCmd(nodeBin, skillDir, "factory", "pre-bash"), "Bash");
  if (plan) {
    console.log(`plan factory hooks -> ${file}`);
    return;
  }
  writeJson(file, data);
  console.log(`registered factory hooks -> ${file}`);
}

const HOOK_HOSTS = {
  cursor: registerCursor,
  claude: registerClaude,
  codex: registerCodex,
  gemini: registerGemini,
  copilot: registerCopilot,
  windsurf: registerWindsurf,
  cline: registerCline,
  kiro: registerKiro,
  factory: registerFactory,
};

function registerForHost(host, opts) {
  const fn = HOOK_HOSTS[host];
  if (!fn) return false;
  fn(opts);
  return true;
}

module.exports = {
  HOOK_HOSTS,
  registerForHost,
  hookCmd,
};
