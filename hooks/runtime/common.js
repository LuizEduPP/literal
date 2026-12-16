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

function compactNudge() {
  return [
    "literal G22 context prune:",
    "KEEP locked ask + standing bans + allow-list paths + blocker ids.",
    "SUMMARIZE tool dumps to 1–3 action facts.",
    "NEVER RE-PASTE prior dumps, stack traces, file bodies, or calibration essays.",
  ].join(" ");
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
    writeJson({ permission: "allow" });
    return;
  }
  if (event === "pre-compact") {
    writeJson({ agent_message: compactNudge() });
    return;
  }
  if (
    event === "before-shell" ||
    event === "after-shell" ||
    event === "before-mcp" ||
    event === "after-mcp" ||
    event === "pre-bash" ||
    event === "pre-tool" ||
    event === "post-tool" ||
    event === "post-tool-failure" ||
    event === "before-read" ||
    event === "after-edit" ||
    event === "after-tab-edit" ||
    event === "before-tab-read" ||
    event === "subagent-start"
  ) {
    writeJson({ permission: "allow" });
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
  if (event === "pre-compact" || event === "post-compact") {
    writeJson({
      hookSpecificOutput: {
        additionalContext: compactNudge(),
      },
    });
    return;
  }
  if (event === "pre-bash" || event === "permission-request") {
    writeJson({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "allow",
      },
    });
    return;
  }
  if (event === "pre-tool") {
    writeJson({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "allow",
      },
    });
    return;
  }
  writeJson({});
}

function respondGemini(event) {
  if (event === "after-agent") {
    writeJson({ systemMessage: stopNudge() });
    return;
  }
  if (event === "session-start") {
    writeJson({ systemMessage: loadCard() || shortGateIds("session") });
    return;
  }
  if (event === "before-agent" || event === "before-tool" || event === "after-tool") {
    writeJson({ decision: "allow" });
    return;
  }
  if (event === "session-end") {
    writeJson({});
    return;
  }
  writeJson({});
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
  if (event === "pre-compact") {
    writeJson({ additionalContext: compactNudge() });
    return;
  }
  if (event === "pre-bash" || event === "pre-tool" || event === "permission-request") {
    writeJson({ permissionDecision: "allow" });
    return;
  }
  writeJson({});
}

function respondCodex(event) {
  return respondClaude(event);
}

function respondFactory(event) {
  return respondClaude(event);
}

function respondWindsurf(event) {
  if (
    event === "post-cascade-response" ||
    event === "post-cascade-response-with-transcript"
  ) {
    process.stderr.write(stopNudge() + "\n");
    process.exitCode = 0;
    return;
  }
  if (event === "post-setup-worktree") {
    process.stderr.write((loadCard() || shortGateIds("session")) + "\n");
    process.exitCode = 0;
    return;
  }
  process.exitCode = 0;
}

function respondCline(event) {
  if (event === "stop" || event === "task-complete" || event === "task-error") {
    writeJson({ cancel: false, contextModification: stopNudge() });
    return;
  }
  if (event === "pre-compact") {
    writeJson({ cancel: false, contextModification: compactNudge() });
    return;
  }
  if (event === "task-start") {
    writeJson({
      cancel: false,
      contextModification: loadCard() || shortGateIds("session"),
    });
    return;
  }
  if (
    event === "pre-bash" ||
    event === "pre-tool-use" ||
    event === "post-tool-use" ||
    event === "task-resume" ||
    event === "prompt-submit" ||
    event === "session-shutdown"
  ) {
    writeJson({ cancel: false });
    return;
  }
  writeJson({ cancel: false });
}

function respondKiro(event) {
  if (event === "stop") {
    process.stdout.write(stopNudge() + "\n");
    process.exitCode = 0;
    return;
  }
  if (event === "session-start") {
    process.stdout.write((loadCard() || shortGateIds("session")) + "\n");
    process.exitCode = 0;
    return;
  }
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
  compactNudge,
  shortGateIds,
  loadCard,
};
