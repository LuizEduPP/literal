#!/usr/bin/env node
"use strict";

const {
  cardText,
  readStdinJson,
  emit,
  looksFalseDone,
  isGitWriteCommand,
  isDangerousGitWrite,
  isDangerousShellCommand,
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
    process.stdout.write(card + "\n");
    return;
  }
  const hookEventName =
    event === "sessionstart" || event === "session-start"
      ? "SessionStart"
      : event === "userpromptsubmit" || event === "prompt-submit"
        ? "UserPromptSubmit"
        : event === "precompact" || event === "pre-compact"
          ? "PreCompact"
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
  if (data.status === "aborted" || data.status === "error") return;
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

function handleShellGate() {
  const cmd = extractCommand(data);
  const dangerousShell = isDangerousShellCommand(cmd);
  const gitWrite = isGitWriteCommand(cmd);
  if (!dangerousShell && !gitWrite) {
    if (host === "cursor" || host === "copilot") emit({ permission: "allow" });
    return;
  }
  if (dangerousShell) {
    const reason =
      "literal shell gate: destructive or pipe-to-shell pattern (rm -rf on /|~, chmod 777 on /|~, mkfs, dd to /dev, curl|sh). Confirm only if the user ordered it this turn.";
    if (host === "cursor") {
      emit({
        permission: "ask",
        user_message: "literal: confirm dangerous shell command.",
        agent_message: reason,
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
    emit({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    });
    return;
  }
  const reason =
    "literal G11: git commit/push/amend/--no-verify blocked unless the user explicitly ordered that git action this turn.";
  if (host === "cursor") {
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
  e === "pre-compact" ||
  e === "precompact" ||
  e === "task-start"
) {
  handleInject();
} else if (
  e === "stop" ||
  e === "agent-stop" ||
  e === "after-agent" ||
  e === "after-agent-response" ||
  e === "post-cascade-response" ||
  e === "subagent-stop" ||
  e === "subagentstop"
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
  handleShellGate();
} else {
  process.exit(0);
}
