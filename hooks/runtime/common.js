"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const GATES_PATH = path.join(__dirname, "..", "shared", "gates.json");
const CARD_PATH = path.join(__dirname, "..", "..", "checklists", "operating-card.txt");

function loadGates() {
  return JSON.parse(fs.readFileSync(GATES_PATH, "utf8"));
}

function loadCard() {
  try {
    return fs.readFileSync(CARD_PATH, "utf8").trim();
  } catch {
    return "";
  }
}

function gatesForChannel(channel) {
  return loadGates().filter((g) => Array.isArray(g.channels) && g.channels.includes(channel));
}

function allGates() {
  return loadGates();
}

function shortGateIds(channel) {
  const gates = gatesForChannel(channel);
  const list = gates.length ? gates : allGates();
  return "literal gates " + list.map((g) => g.id).join(" ");
}

function stopNudge() {
  return "literal: before done, verify G1–G25 with evidence this turn. Fail any → keep working; all pass → one-line delivery.";
}

function readStdin() {
  return new Promise((resolve) => {
    const chunks = [];
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => chunks.push(c));
    process.stdin.on("end", () => {
      const raw = chunks.join("");
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({ _raw: raw });
      }
    });
  });
}

function writeJson(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function sessionKey(payload) {
  return (
    (payload &&
      (payload.session_id ||
        payload.conversation_id ||
        payload.generation_id ||
        payload.cursor_version)) ||
    "default"
  );
}

function stopStatePath(payload) {
  return path.join(os.tmpdir(), `literal-stop-${String(sessionKey(payload)).replace(/[^\w.-]/g, "_")}`);
}

function respondCursor(event, payload) {
  if (event === "stop" || event === "subagent-stop") {
    if (payload && payload.status && payload.status !== "completed") {
      writeJson({});
      return;
    }
    const n = Number(payload && payload.loop_count) || 0;
    const stamp = stopStatePath(payload);
    if (n === 0 && !fs.existsSync(stamp)) {
      try {
        fs.writeFileSync(stamp, String(Date.now()));
      } catch {}
      writeJson({ followup_message: stopNudge() });
      return;
    }
    writeJson({});
    return;
  }
  if (event === "session-start") {
    writeJson({
      agent_message: loadCard() || shortGateIds("session"),
    });
    return;
  }
  if (event === "prompt-submit" || event === "before-submit-prompt") {
    writeJson({ permission: "allow", agent_message: shortGateIds("prompt") });
    return;
  }
  if (event === "pre-compact") {
    writeJson({ agent_message: shortGateIds("compact") });
    return;
  }
  if (
    event === "before-shell" ||
    event === "after-shell" ||
    event === "before-mcp" ||
    event === "after-mcp" ||
    event === "pre-bash"
  ) {
    writeJson({ permission: "allow", agent_message: shortGateIds("shell") });
    return;
  }
  if (
    event === "pre-tool" ||
    event === "post-tool" ||
    event === "post-tool-failure" ||
    event === "before-read" ||
    event === "after-edit" ||
    event === "after-tab-edit" ||
    event === "before-tab-read"
  ) {
    writeJson({ permission: "allow", agent_message: shortGateIds("edit") });
    return;
  }
  if (event === "subagent-start") {
    writeJson({ permission: "allow", agent_message: shortGateIds("subagent") });
    return;
  }
  if (event === "after-response" || event === "after-thought") {
    writeJson({});
    return;
  }
  if (event === "session-end" || event === "workspace-open") {
    writeJson({});
    return;
  }
  writeJson({ permission: "allow" });
}

function respondClaude(event) {
  if (event === "stop" || event === "subagent-stop") {
    writeJson({
      hookSpecificOutput: {
        additionalContext: stopNudge(),
      },
    });
    return;
  }
  if (event === "session-start") {
    writeJson({
      hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: loadCard() || shortGateIds("session"),
      },
    });
    return;
  }
  if (event === "prompt-submit") {
    writeJson({
      hookSpecificOutput: {
        hookEventName: "UserPromptSubmit",
        additionalContext: shortGateIds("prompt"),
      },
    });
    return;
  }
  if (event === "pre-compact" || event === "post-compact") {
    writeJson({
      hookSpecificOutput: {
        additionalContext: shortGateIds("compact"),
      },
    });
    return;
  }
  if (event === "pre-bash" || event === "permission-request") {
    writeJson({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "allow",
        additionalContext: shortGateIds("shell"),
      },
    });
    return;
  }
  if (event === "pre-tool") {
    writeJson({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "allow",
        additionalContext: shortGateIds("edit"),
      },
    });
    return;
  }
  if (event === "after-edit" || event === "post-tool" || event === "post-tool-failure") {
    writeJson({
      hookSpecificOutput: {
        additionalContext: shortGateIds("edit"),
      },
    });
    return;
  }
  writeJson({
    hookSpecificOutput: {
      additionalContext: shortGateIds("stop"),
    },
  });
}

function respondGemini(event) {
  if (event === "after-agent") {
    writeJson({ systemMessage: stopNudge() });
    return;
  }
  if (event === "before-agent") {
    writeJson({ decision: "allow", systemMessage: shortGateIds("prompt") });
    return;
  }
  if (event === "before-tool" || event === "after-tool") {
    writeJson({ decision: "allow", systemMessage: shortGateIds("shell") });
    return;
  }
  if (event === "session-start") {
    writeJson({ systemMessage: loadCard() || shortGateIds("session") });
    return;
  }
  if (event === "session-end") {
    writeJson({});
    return;
  }
  writeJson({ systemMessage: shortGateIds("stop") });
}

function respondCopilot(event) {
  if (event === "stop" || event === "agent-stop" || event === "subagent-stop") {
    writeJson({ additionalContext: stopNudge() });
    return;
  }
  if (event === "session-start") {
    writeJson({ additionalContext: loadCard() || shortGateIds("session") });
    return;
  }
  if (event === "prompt-submit" || event === "user-prompt-submitted") {
    writeJson({ additionalContext: shortGateIds("prompt") });
    return;
  }
  if (event === "pre-bash" || event === "pre-tool" || event === "permission-request") {
    writeJson({
      permissionDecision: "allow",
      additionalContext: shortGateIds("shell"),
    });
    return;
  }
  if (event === "post-tool" || event === "post-tool-failure") {
    writeJson({ additionalContext: shortGateIds("edit") });
    return;
  }
  if (event === "pre-compact") {
    writeJson({ additionalContext: shortGateIds("compact") });
    return;
  }
  writeJson({ additionalContext: shortGateIds("stop") });
}

function respondCodex(event) {
  return respondClaude(event);
}

function respondFactory(event) {
  return respondClaude(event);
}

function respondWindsurf(event) {
  const map = {
    "pre-user-prompt": "prompt",
    "pre-run-command": "shell",
    "post-run-command": "shell",
    "pre-write-code": "edit",
    "post-write-code": "edit",
    "pre-read-code": "edit",
    "post-read-code": "edit",
    "pre-mcp-tool-use": "shell",
    "post-mcp-tool-use": "shell",
    "post-cascade-response": "stop",
    "post-cascade-response-with-transcript": "stop",
    "post-setup-worktree": "session",
  };
  const ch = map[event] || "stop";
  if (ch === "stop") process.stderr.write(stopNudge() + "\n");
  else process.stderr.write(shortGateIds(ch) + "\n");
  process.exitCode = 0;
}

function respondCline(event) {
  if (event === "stop" || event === "task-complete" || event === "task-error") {
    writeJson({ cancel: false, contextModification: stopNudge() });
    return;
  }
  if (event === "pre-bash" || event === "pre-tool-use") {
    writeJson({ cancel: false, contextModification: shortGateIds("shell") });
    return;
  }
  if (event === "post-tool-use") {
    writeJson({ cancel: false, contextModification: shortGateIds("edit") });
    return;
  }
  if (
    event === "task-start" ||
    event === "task-resume" ||
    event === "prompt-submit" ||
    event === "session-shutdown"
  ) {
    writeJson({
      cancel: false,
      contextModification:
        event === "task-start" ? loadCard() || shortGateIds("session") : shortGateIds("session"),
    });
    return;
  }
  if (event === "pre-compact") {
    writeJson({ cancel: false, contextModification: shortGateIds("compact") });
    return;
  }
  writeJson({ cancel: false, contextModification: shortGateIds("stop") });
}

function respondKiro(event) {
  if (event === "stop") {
    process.stdout.write(stopNudge() + "\n");
    process.exitCode = 0;
    return;
  }
  if (event === "pre-bash") {
    process.stderr.write(shortGateIds("shell") + "\n");
    process.exitCode = 0;
    return;
  }
  if (event === "pre-tool" || event === "post-tool") {
    process.stderr.write(shortGateIds("edit") + "\n");
    process.exitCode = 0;
    return;
  }
  if (event === "prompt-submit") {
    process.stdout.write(shortGateIds("prompt") + "\n");
    process.exitCode = 0;
    return;
  }
  process.stdout.write((loadCard() || shortGateIds("session")) + "\n");
  process.exitCode = 0;
}

async function handle(host, event) {
  const payload = await readStdin();
  if (host === "cursor") return respondCursor(event, payload);
  if (host === "claude") return respondClaude(event, payload);
  if (host === "codex") return respondCodex(event, payload);
  if (host === "gemini") return respondGemini(event, payload);
  if (host === "copilot") return respondCopilot(event, payload);
  if (host === "factory") return respondFactory(event, payload);
  if (host === "windsurf") return respondWindsurf(event, payload);
  if (host === "cline") return respondCline(event, payload);
  if (host === "kiro") return respondKiro(event, payload);
  writeJson({});
}

module.exports = {
  handle,
  allGates,
  gatesForChannel,
  stopNudge,
  shortGateIds,
  loadCard,
};
