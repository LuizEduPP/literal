"use strict";

const fs = require("fs");
const path = require("path");

const CARD_PATH = path.join(__dirname, "..", "shared", "gate-card.txt");

function cardText() {
  return fs.readFileSync(CARD_PATH, "utf8").trim();
}

function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, "utf8");
    if (!raw.trim()) return {};
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function emit(obj) {
  process.stdout.write(JSON.stringify(obj));
}

const HOST_KIND = {
  cursor: "cursor",
  copilot: "cursor",
  windsurf: "stdout",
};

const CLAUDE_EVENTS = {
  "session-start": "SessionStart",
  sessionstart: "SessionStart",
  "prompt-submit": "UserPromptSubmit",
  userpromptsubmit: "UserPromptSubmit",
  "before-submit-prompt": "UserPromptSubmit",
  "pre-user-prompt": "UserPromptSubmit",
  "pre-compact": "PreCompact",
  precompact: "PreCompact",
  "task-start": "SessionStart",
  stop: "Stop",
  "agent-stop": "Stop",
  "after-agent": "Stop",
  "after-agent-response": "Stop",
  "post-cascade-response": "Stop",
  "subagent-stop": "Stop",
  subagentstop: "Stop",
  "pre-bash": "PreToolUse",
  "before-shell": "PreToolUse",
  pretooluse: "PreToolUse",
  "pre-tool-use": "PreToolUse",
  "before-tool": "PreToolUse",
  "pre-run-command": "PreToolUse",
  "pre-write-code": "PreToolUse",
};

function injectGates(host, event, card) {
  const kind = HOST_KIND[host] || "claude";
  const emitters = {
    cursor: () => emit({ additional_context: card, permission: "allow" }),
    stdout: () => {
      process.stdout.write(card + "\n");
    },
    claude: () =>
      emit({
        hookSpecificOutput: {
          hookEventName: CLAUDE_EVENTS[event] || "SessionStart",
          additionalContext: card,
        },
      }),
  };
  emitters[kind]();
}

module.exports = {
  cardText,
  readStdinJson,
  emit,
  injectGates,
};
