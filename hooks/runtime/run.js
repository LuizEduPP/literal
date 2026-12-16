#!/usr/bin/env node
"use strict";

/**
 * literal host hook entry.
 * Usage: node run.js --host <host> --event <event>
 * Reads JSON on stdin; prints host-shaped JSON on stdout.
 */

const {
  cardText,
  readStdinJson,
  emit,
  looksFalseDone,
  isGitWriteCommand,
  isDangerousGitWrite,
  extractCommand,
  extractLastMessage,
} = require("./common");

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  if (i >= 0 && process.argv[i + 1]) return process.argv[i + 1];
  return fallback;
}

const host = (arg("--host", process.env.LITERAL_HOOK_HOST || "claude") || "").toLowerCase();
const event = (arg("--event", process.env.LITERAL_HOOK_EVENT || "") || "").toLowerCase();

const data = readStdinJson();
const card = cardText();

function handleInject() {
  if (host === "cursor" || host === "copilot") {
    emit({ additional_context: card });
    return;
  }
  if (host === "windsurf") {
    // pre_user_prompt: best-effort stdout; Cascade has no SessionStart inject API like Claude.
    process.stdout.write(card + "\n");
    return;
  }
  // Claude / Codex / Gemini / Kiro / Factory / default
  const hookEventName =
    event === "sessionstart" || event === "session-start"
      ? "SessionStart"
      : event === "userpromptsubmit" || event === "prompt-submit"
        ? "UserPromptSubmit"
        : "SessionStart";
  emit({
    hookSpecificOutput: {
      hookEventName,
      additionalContext: card,
    },
  });
}

function handleStop() {
  if (data.stop_hook_active === true) return;
  const msg = extractLastMessage(data);
  if (!looksFalseDone(msg)) return;
  const reason =
    "literal Stop gate: reply looks like false-done (compile/restart/ok-diary or want-me-to). Prove the locked ask end state (G5/G21) or state one evidenced blocker.";
  if (host === "cursor" || host === "copilot") {
    emit({ followup_message: reason });
    return;
  }
  if (host === "cline") {
    emit({ cancel: true, errorMessage: reason });
    return;
  }
  if (host === "windsurf") {
    process.stderr.write(reason + "\n");
    process.exit(2);
  }
  emit({ decision: "block", reason });
}

function handleGitGate() {
  const cmd = extractCommand(data);
  if (!isGitWriteCommand(cmd)) {
    if (host === "cursor" || host === "copilot") emit({ permission: "allow" });
    return;
  }
  const reason =
    "literal G11: git commit/push/amend/--no-verify blocked unless the user explicitly ordered that git action this turn.";
  if (host === "cursor") {
    // Hook has no chat context. Cursor agent maps permission:"ask" → hard reject,
    // which also blocks explicit "commit e push" asks. Allow plain commit/push;
    // still ask on --no-verify / force. Skill G11 still binds unasked writes.
    if (isDangerousGitWrite(cmd)) {
      emit({
        permission: "ask",
        user_message: "literal G11: confirm dangerous git write (--no-verify / force).",
        agent_message: reason,
      });
      return;
    }
    emit({
      permission: "allow",
      agent_message:
        "literal G11: allowed by hook (no chat context). Only proceed if the user ordered this git write this turn.",
    });
    return;
  }
  if (host === "copilot") {
    emit({
      permissionDecision: "deny",
      permissionDecisionReason: reason,
    });
    return;
  }
  if (host === "cline") {
    emit({ cancel: true, errorMessage: reason });
    return;
  }
  if (host === "gemini") {
    emit({ decision: "deny", reason });
    return;
  }
  if (host === "windsurf" || host === "kiro") {
    process.stderr.write(reason + "\n");
    process.exit(2);
  }
  // claude / codex / factory
  emit({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: reason,
    },
  });
}

const e = event.replace(/_/g, "-");
if (
  e === "session-start" ||
  e === "sessionstart" ||
  e === "prompt-submit" ||
  e === "userpromptsubmit" ||
  e === "before-submit-prompt" ||
  e === "pre-user-prompt" ||
  e === "task-start"
) {
  handleInject();
} else if (
  e === "stop" ||
  e === "agent-stop" ||
  e === "after-agent" ||
  e === "post-cascade-response"
) {
  handleStop();
} else if (
  e === "pre-bash" ||
  e === "before-shell" ||
  e === "pretooluse" ||
  e === "pre-tool-use" ||
  e === "before-tool" ||
  e === "pre-run-command" ||
  e === "pre-write-code"
) {
  handleGitGate();
} else {
  // Unknown event: fail open, no output.
  process.exit(0);
}
