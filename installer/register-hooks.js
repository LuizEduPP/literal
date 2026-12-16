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

function isLiteralPrompt(p) {
  return typeof p === "string" && p.includes("literal gate judge");
}

function filterCursorEntries(entries) {
  return (Array.isArray(entries) ? entries : []).filter((e) => {
    if (!e || typeof e !== "object") return true;
    if (isLiteralCmd(e.command)) return false;
    if (e.type === "prompt" && isLiteralPrompt(e.prompt)) return false;
    return true;
  });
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
    const cleaned = inner.filter((h) => {
      if (!h) return false;
      if (isLiteralCmd(h.command)) return false;
      if (h.type === "prompt" && isLiteralPrompt(h.prompt)) return false;
      return true;
    });
    if (!cleaned.length) continue;
    kept.push({ ...item, hooks: cleaned });
  }
  return kept;
}

function putCursor(hooks, event, entries) {
  const prev = filterCursorEntries(hooks[event]);
  hooks[event] = prev.concat(entries);
}

function putClaudeEvent(hooks, event, command, matcher) {
  const prev = stripClaudeBlocks(hooks[event]);
  const block = { hooks: [{ type: "command", command }] };
  if (matcher) block.matcher = matcher;
  prev.push(block);
  hooks[event] = prev;
}

function putClaudePrompt(hooks, event, prompt, matcher) {
  const prev = stripClaudeBlocks(hooks[event]);
  const block = { hooks: [{ type: "prompt", prompt }] };
  if (matcher) block.matcher = matcher;
  prev.push(block);
  hooks[event] = prev;
}

function loadPromptFns(skillDir) {
  const candidates = [
    path.join(skillDir, "hooks", "runtime", "prompt-text.js"),
    path.join(__dirname, "..", "hooks", "runtime", "prompt-text.js"),
  ];
  for (const file of candidates) {
    try {
      return require(file);
    } catch {}
  }
  throw new Error("literal prompt-text.js not found");
}

function registerCursor({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".cursor", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { version: 1 };
  if (!data.version) data.version = 1;
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  for (const key of Object.keys(hooks)) {
    hooks[key] = filterCursorEntries(hooks[key]);
  }
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const c = (ev) => ({
    command: `${JSON.stringify(nodeBin)} ${JSON.stringify(run)} --host cursor --event ${ev}`,
  });
  const prompts = loadPromptFns(skillDir);
  putCursor(hooks, "sessionStart", [c("session-start")]);
  putCursor(hooks, "sessionEnd", [c("session-end")]);
  putCursor(hooks, "beforeSubmitPrompt", [
    c("prompt-submit"),
    { type: "prompt", prompt: prompts.submitPrompt(), timeout: 15 },
  ]);
  putCursor(hooks, "preCompact", [
    c("pre-compact"),
    { type: "prompt", prompt: prompts.compactPrompt(), timeout: 15 },
  ]);
  putCursor(hooks, "preToolUse", [
    c("pre-tool"),
    { type: "prompt", prompt: prompts.editPrompt(), timeout: 15, matcher: "Write|Edit|Delete|Task" },
  ]);
  putCursor(hooks, "postToolUse", [c("post-tool")]);
  putCursor(hooks, "postToolUseFailure", [c("post-tool-failure")]);
  putCursor(hooks, "beforeShellExecution", [
    c("before-shell"),
    { type: "prompt", prompt: prompts.shellPrompt(), timeout: 15 },
  ]);
  putCursor(hooks, "afterShellExecution", [c("after-shell")]);
  putCursor(hooks, "beforeMCPExecution", [
    c("before-mcp"),
    { type: "prompt", prompt: prompts.shellPrompt(), timeout: 15 },
  ]);
  putCursor(hooks, "afterMCPExecution", [c("after-mcp")]);
  putCursor(hooks, "beforeReadFile", [c("before-read")]);
  putCursor(hooks, "afterFileEdit", [c("after-edit")]);
  putCursor(hooks, "subagentStart", [c("subagent-start")]);
  putCursor(hooks, "subagentStop", [Object.assign(c("subagent-stop"), { loop_limit: 5 })]);
  putCursor(hooks, "stop", [
    Object.assign(c("stop"), { loop_limit: 5 }),
    { type: "prompt", prompt: prompts.stopPrompt(), timeout: 20 },
  ]);
  putCursor(hooks, "afterAgentResponse", [c("after-response")]);
  putCursor(hooks, "afterAgentThought", [c("after-thought")]);
  putCursor(hooks, "beforeTabFileRead", [c("before-tab-read")]);
  putCursor(hooks, "afterTabFileEdit", [c("after-tab-edit")]);
  if (plan) {
    console.log(`plan cursor hooks -> ${file}`);
    return true;
  }
  writeJson(file, data);
  console.log(`registered cursor hooks -> ${file}`);
  return true;
}

function registerClaude({ skillDir, nodeBin, settings, plan }) {
  const file = settings || home(".claude", "settings.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : {};
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  for (const key of Object.keys(hooks)) {
    hooks[key] = stripClaudeBlocks(hooks[key]);
  }
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const command = (ev) => `${nodeBin} ${JSON.stringify(run)} --host claude --event ${ev}`;
  const prompts = loadPromptFns(skillDir);
  const claudeEvents = [
    ["SessionStart", "session-start"],
    ["SessionEnd", "session-end"],
    ["Setup", "session-start"],
    ["UserPromptSubmit", "prompt-submit"],
    ["UserPromptExpansion", "prompt-submit"],
    ["PreCompact", "pre-compact"],
    ["PostCompact", "post-compact"],
    ["Stop", "stop"],
    ["StopFailure", "stop"],
    ["Interrupt", "stop"],
    ["SubagentStart", "subagent-start"],
    ["SubagentStop", "subagent-stop"],
    ["PostToolUse", "post-tool"],
    ["PostToolUseFailure", "post-tool-failure"],
    ["PostToolBatch", "post-tool"],
    ["PermissionRequest", "permission-request"],
    ["PermissionDenied", "permission-request"],
    ["Notification", "session-end"],
    ["InstructionsLoaded", "session-start"],
    ["ConfigChange", "session-end"],
    ["CwdChanged", "session-end"],
    ["DirectoryAdded", "session-end"],
    ["FileChanged", "after-edit"],
    ["TaskCreated", "subagent-start"],
    ["TaskCompleted", "subagent-stop"],
    ["PreModelSwitch", "session-end"],
    ["PostModelSwitch", "session-end"],
    ["Elicitation", "permission-request"],
    ["ElicitationResult", "permission-request"],
  ];
  for (const [name, ev] of claudeEvents) {
    putClaudeEvent(hooks, name, command(ev));
  }
  putClaudePrompt(hooks, "UserPromptSubmit", prompts.submitPrompt());
  putClaudePrompt(hooks, "Stop", prompts.stopPrompt());
  putClaudePrompt(hooks, "PreCompact", prompts.compactPrompt());
  putClaudeEvent(hooks, "PreToolUse", command("pre-bash"), "Bash|PowerShell");
  putClaudePrompt(hooks, "PreToolUse", prompts.shellPrompt(), "Bash|PowerShell");
  putClaudeEvent(hooks, "PreToolUse", command("pre-tool"), "Edit|Write|Read");
  putClaudePrompt(hooks, "PreToolUse", prompts.editPrompt(), "Edit|Write");
  putClaudeEvent(hooks, "PostToolUse", command("after-edit"), "Edit|Write");
  if (plan) {
    console.log(`plan claude hooks -> ${file}`);
    return true;
  }
  writeJson(file, data);
  console.log(`registered claude hooks -> ${file}`);
  return true;
}

function registerCodex({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".codex", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { hooks: {} };
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  for (const key of Object.keys(hooks)) {
    hooks[key] = stripClaudeBlocks(hooks[key]);
  }
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const command = (ev) => `${nodeBin} ${JSON.stringify(run)} --host codex --event ${ev}`;
  const codexEvents = [
    ["SessionStart", "session-start"],
    ["SessionEnd", "session-end"],
    ["UserPromptSubmit", "prompt-submit"],
    ["PreToolUse", "pre-tool"],
    ["PostToolUse", "post-tool"],
    ["PermissionRequest", "permission-request"],
    ["Stop", "stop"],
    ["SubagentStart", "subagent-start"],
    ["SubagentStop", "subagent-stop"],
    ["PreCompact", "pre-compact"],
    ["PostCompact", "post-compact"],
    ["PreModelRequest", "session-end"],
    ["PostModelRequest", "after-response"],
    ["Interrupt", "stop"],
  ];
  const prompts = loadPromptFns(skillDir);
  for (const [name, ev] of codexEvents) {
    putClaudeEvent(hooks, name, command(ev));
  }
  putClaudePrompt(hooks, "UserPromptSubmit", prompts.submitPrompt());
  putClaudePrompt(hooks, "Stop", prompts.stopPrompt());
  putClaudePrompt(hooks, "PreCompact", prompts.compactPrompt());
  putClaudeEvent(hooks, "PreToolUse", command("pre-bash"), "Bash");
  putClaudePrompt(hooks, "PreToolUse", prompts.shellPrompt(), "Bash");
  if (plan) {
    console.log(`plan codex hooks -> ${file}`);
    return true;
  }
  writeJson(file, data);
  console.log(`registered codex hooks -> ${file}`);
  return true;
}

function registerGemini({ skillDir, nodeBin, settings, plan }) {
  const file = settings || home(".gemini", "settings.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : {};
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  for (const key of Object.keys(hooks)) {
    hooks[key] = stripClaudeBlocks(hooks[key]);
  }
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const command = (ev) => `${nodeBin} ${JSON.stringify(run)} --host gemini --event ${ev}`;
  putClaudeEvent(hooks, "SessionStart", command("session-start"));
  putClaudeEvent(hooks, "SessionEnd", command("session-end"));
  putClaudeEvent(hooks, "BeforeAgent", command("before-agent"));
  putClaudeEvent(hooks, "AfterAgent", command("after-agent"));
  putClaudeEvent(hooks, "BeforeTool", command("before-tool"), ".*");
  putClaudeEvent(hooks, "AfterTool", command("after-tool"), ".*");
  if (plan) {
    console.log(`plan gemini hooks -> ${file}`);
    return true;
  }
  writeJson(file, data);
  console.log(`registered gemini hooks -> ${file}`);
  return true;
}

function registerCopilot({ skillDir, nodeBin, hooksDir, plan }) {
  const dir = hooksDir || home(".copilot", "hooks");
  const file = path.join(dir, "literal.json");
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const command = (ev) => `${nodeBin} ${JSON.stringify(run)} --host copilot --event ${ev}`;
  const payload = {
    version: 1,
    name: "literal",
    hooks: {
      sessionStart: [{ type: "command", command: command("session-start") }],
      sessionEnd: [{ type: "command", command: command("session-end") }],
      userPromptSubmitted: [{ type: "command", command: command("prompt-submit") }],
      preToolUse: [
        {
          type: "command",
          command: command("pre-tool"),
          matcher: "shell|bash|Shell|Write|Edit|Read|Agent|Task",
        },
      ],
      postToolUse: [{ type: "command", command: command("post-tool") }],
      postToolUseFailure: [{ type: "command", command: command("post-tool-failure") }],
      permissionRequest: [{ type: "command", command: command("permission-request") }],
      preCompact: [{ type: "command", command: command("pre-compact") }],
      subagentStart: [{ type: "command", command: command("subagent-start") }],
      subagentStop: [{ type: "command", command: command("subagent-stop") }],
      agentStop: [{ type: "command", command: command("agent-stop") }],
      errorOccurred: [{ type: "command", command: command("stop") }],
      notification: [{ type: "command", command: command("session-end") }],
    },
  };
  if (plan) {
    console.log(`plan copilot hooks -> ${file}`);
    return true;
  }
  writeJson(file, payload);
  console.log(`registered copilot hooks -> ${file}`);
  return true;
}

function registerWindsurf({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".codeium", "windsurf", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : { hooks: {} };
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  data.hooks = hooks;
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const put = (event, eventName) => {
    const prev = Array.isArray(hooks[event]) ? hooks[event] : [];
    const kept = prev.filter((e) => !(e && isLiteralCmd(e.command)));
    kept.push({
      command: `${nodeBin} ${JSON.stringify(run)} --host windsurf --event ${eventName}`,
      show_output: true,
    });
    hooks[event] = kept;
  };
  put("pre_user_prompt", "pre-user-prompt");
  put("pre_read_code", "pre-read-code");
  put("post_read_code", "post-read-code");
  put("pre_write_code", "pre-write-code");
  put("post_write_code", "post-write-code");
  put("pre_run_command", "pre-run-command");
  put("post_run_command", "post-run-command");
  put("pre_mcp_tool_use", "pre-mcp-tool-use");
  put("post_mcp_tool_use", "post-mcp-tool-use");
  put("post_cascade_response", "post-cascade-response");
  put("post_cascade_response_with_transcript", "post-cascade-response-with-transcript");
  put("post_setup_worktree", "post-setup-worktree");
  if (plan) {
    console.log(`plan windsurf hooks -> ${file}`);
    return true;
  }
  writeJson(file, data);
  console.log(`registered windsurf hooks -> ${file}`);
  return true;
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
  const sh = (ev) =>
    `#!/usr/bin/env bash\nexec ${JSON.stringify(nodeBin)} ${JSON.stringify(run)} --host cline --event ${ev}\n`;
  const ps1 = (ev) =>
    `param([string]$EventName)\n& ${JSON.stringify(nodeBin)} ${JSON.stringify(run)} --host cline --event ${ev}\n`;
  if (plan) {
    console.log(`plan cline hooks -> ${dirs.join(", ")}`);
    return true;
  }
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
    const map = {
      TaskStart: "task-start",
      TaskResume: "task-resume",
      TaskCancel: "task-cancel",
      TaskComplete: "task-complete",
      TaskError: "task-error",
      UserPromptSubmit: "prompt-submit",
      PreToolUse: "pre-tool-use",
      PostToolUse: "post-tool-use",
      PreCompact: "pre-compact",
      SessionShutdown: "session-shutdown",
    };
    for (const [ev, name] of Object.entries(map)) {
      writeExecWrapper(path.join(dir, ev), sh(name));
      writeExecWrapper(path.join(dir, `${ev}.ps1`), ps1(name));
    }
    console.log(`registered cline hooks -> ${dir}`);
  }
  return true;
}

function registerKiro({ skillDir, nodeBin, hooksDir, plan }) {
  const dir = hooksDir || home(".kiro", "hooks");
  const file = path.join(dir, "literal.json");
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const command = (ev) => `${nodeBin} ${JSON.stringify(run)} --host kiro --event ${ev}`;
  const prompts = loadPromptFns(skillDir);
  const payload = {
    version: "v1",
    hooks: [
      {
        name: "literal-session",
        trigger: "SessionStart",
        action: { type: "command", command: command("session-start") },
      },
      {
        name: "literal-stop-agent",
        trigger: "Stop",
        action: { type: "agent", prompt: prompts.stopPrompt() },
      },
      {
        name: "literal-stop-cmd",
        trigger: "Stop",
        action: { type: "command", command: command("stop") },
      },
      {
        name: "literal-prompt",
        trigger: "UserPromptSubmit",
        action: { type: "command", command: command("prompt-submit") },
      },
      {
        name: "literal-prompt-agent",
        trigger: "UserPromptSubmit",
        action: { type: "agent", prompt: prompts.submitPrompt() },
      },
      {
        name: "literal-pretool",
        trigger: "PreToolUse",
        matcher: "shell|Bash|bash|Execute",
        action: { type: "command", command: command("pre-bash") },
      },
      {
        name: "literal-edit",
        trigger: "PreToolUse",
        matcher: "write|Write|Edit|fs_write",
        action: { type: "agent", prompt: prompts.editPrompt() },
      },
      {
        name: "literal-posttool",
        trigger: "PostToolUse",
        action: { type: "command", command: command("post-tool") },
      },
      {
        name: "literal-file-changed",
        trigger: "FileChanged",
        action: { type: "command", command: command("after-edit") },
      },
      {
        name: "literal-file-edited",
        trigger: "FileEdited",
        action: { type: "command", command: command("after-edit") },
      },
      {
        name: "literal-task-created",
        trigger: "TaskCreated",
        action: { type: "command", command: command("subagent-start") },
      },
      {
        name: "literal-task-completed",
        trigger: "TaskCompleted",
        action: { type: "command", command: command("subagent-stop") },
      },
    ],
  };
  if (plan) {
    console.log(`plan kiro hooks -> ${file}`);
    return true;
  }
  writeJson(file, payload);
  console.log(`registered kiro hooks -> ${file}`);
  return true;
}

function registerFactory({ skillDir, nodeBin, hooksJson, plan }) {
  const file = hooksJson || home(".factory", "hooks.json");
  const data = fs.existsSync(file) ? loadsLenient(fs.readFileSync(file, "utf8")) : {};
  const raw = data.hooks && typeof data.hooks === "object" ? data.hooks : data;
  const hooks = raw && typeof raw === "object" ? raw : {};
  const useWrap = Boolean(data.hooks);
  for (const key of Object.keys(hooks)) {
    if (key === "version" || key === "name") continue;
    hooks[key] = stripClaudeBlocks(hooks[key]);
  }
  const run = path.join(skillDir, "hooks", "runtime", "run.js");
  const command = (ev) => `${nodeBin} ${JSON.stringify(run)} --host factory --event ${ev}`;
  putClaudeEvent(hooks, "SessionStart", command("session-start"));
  putClaudeEvent(hooks, "SessionEnd", command("session-end"));
  putClaudeEvent(hooks, "UserPromptSubmit", command("prompt-submit"));
  putClaudeEvent(hooks, "Stop", command("stop"));
  putClaudeEvent(hooks, "SubagentStop", command("subagent-stop"));
  putClaudeEvent(hooks, "PreCompact", command("pre-compact"));
  putClaudeEvent(hooks, "PostToolUse", command("post-tool"));
  putClaudeEvent(hooks, "Notification", command("session-end"));
  putClaudeEvent(hooks, "PreToolUse", command("pre-bash"), "Execute|Bash");
  putClaudeEvent(hooks, "PreToolUse", command("pre-tool"), "Create|Edit|Read");
  const out = useWrap ? { ...data, hooks } : hooks;
  if (plan) {
    console.log(`plan factory hooks -> ${file}`);
    return true;
  }
  writeJson(file, out);
  console.log(`registered factory hooks -> ${file}`);
  return true;
}

function stripJsonHooksFile(file, style) {
  if (!fs.existsSync(file)) return false;
  const data = loadsLenient(fs.readFileSync(file, "utf8"));
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : data;
  let changed = false;
  for (const key of Object.keys(hooks)) {
    if (key === "version" || key === "name") continue;
    const before = hooks[key];
    if (!Array.isArray(before)) continue;
    const after =
      style === "cursor" ? filterCursorEntries(before) : stripClaudeBlocks(before);
    if (JSON.stringify(before) !== JSON.stringify(after)) changed = true;
    if (after.length) hooks[key] = after;
    else {
      delete hooks[key];
      changed = true;
    }
  }
  if (data.hooks) data.hooks = hooks;
  if (changed) writeJson(file, data.hooks ? data : hooks);
  return changed;
}

function unlinkIfExists(file) {
  if (!fs.existsSync(file)) return false;
  fs.unlinkSync(file);
  return true;
}

function unregisterCursor(opts) {
  const file = (opts && opts.hooksJson) || home(".cursor", "hooks.json");
  if (stripJsonHooksFile(file, "cursor")) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
}

function unregisterClaude(opts) {
  const file = (opts && opts.settings) || home(".claude", "settings.json");
  if (stripJsonHooksFile(file, "claude")) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
}

function unregisterCodex(opts) {
  const file = (opts && opts.hooksJson) || home(".codex", "hooks.json");
  if (stripJsonHooksFile(file, "claude")) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
}

function unregisterGemini(opts) {
  const file = (opts && opts.settings) || home(".gemini", "settings.json");
  if (stripJsonHooksFile(file, "claude")) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
}

function unregisterCopilot(opts) {
  const dir = (opts && opts.hooksDir) || home(".copilot", "hooks");
  const file = path.join(dir, "literal.json");
  if (unlinkIfExists(file)) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
}

function unregisterWindsurf(opts) {
  const file = (opts && opts.hooksJson) || home(".codeium", "windsurf", "hooks.json");
  if (!fs.existsSync(file)) return false;
  const data = loadsLenient(fs.readFileSync(file, "utf8"));
  const hooks = data.hooks && typeof data.hooks === "object" ? data.hooks : {};
  let changed = false;
  for (const key of Object.keys(hooks)) {
    const prev = Array.isArray(hooks[key]) ? hooks[key] : [];
    const kept = prev.filter((e) => !(e && isLiteralCmd(e.command)));
    if (kept.length !== prev.length) changed = true;
    if (kept.length) hooks[key] = kept;
    else delete hooks[key];
  }
  data.hooks = hooks;
  if (changed) {
    writeJson(file, data);
    console.log(`removed literal hooks -> ${file}`);
  }
  return changed;
}

function unregisterCline(opts) {
  const dirs = opts && opts.hooksDir
    ? [opts.hooksDir]
    : [home("Documents", "Cline", "Hooks"), home(".clinerules", "hooks")];
  let changed = false;
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      const file = path.join(dir, name);
      if (!fs.statSync(file).isFile()) continue;
      const body = fs.readFileSync(file, "utf8");
      if (!body.includes(LITERAL_MARK) && !body.includes("literal/hooks")) continue;
      fs.unlinkSync(file);
      changed = true;
      console.log(`removed literal hooks -> ${file}`);
    }
  }
  return changed;
}

function unregisterKiro(opts) {
  const dir = (opts && opts.hooksDir) || home(".kiro", "hooks");
  const file = path.join(dir, "literal.json");
  if (unlinkIfExists(file)) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
}

function unregisterFactory(opts) {
  const file = (opts && opts.hooksJson) || home(".factory", "hooks.json");
  if (stripJsonHooksFile(file, "claude")) {
    console.log(`removed literal hooks -> ${file}`);
    return true;
  }
  return false;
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

const UNREGISTER_HOSTS = {
  cursor: unregisterCursor,
  claude: unregisterClaude,
  codex: unregisterCodex,
  gemini: unregisterGemini,
  copilot: unregisterCopilot,
  windsurf: unregisterWindsurf,
  cline: unregisterCline,
  kiro: unregisterKiro,
  factory: unregisterFactory,
};

function registerForHost(host, opts) {
  const fn = HOOK_HOSTS[host];
  if (!fn) return false;
  return fn(opts || {});
}

function unregisterForHost(host, opts) {
  const fn = UNREGISTER_HOSTS[host];
  if (!fn) return false;
  return fn(opts || {});
}

function unregisterAll(opts) {
  let n = 0;
  for (const host of Object.keys(UNREGISTER_HOSTS)) {
    if (unregisterForHost(host, opts)) n += 1;
  }
  return n;
}

module.exports = {
  HOOK_HOSTS,
  registerForHost,
  unregisterForHost,
  unregisterAll,
  loadPromptFns,
};
