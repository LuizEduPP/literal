"use strict";

const fs = require("fs");
const path = require("path");

const CARD_PATH = path.join(__dirname, "..", "shared", "gate-card.txt");

const FALSE_DONE_RE =
  /\bwant me to\b|\b(cargo\s+)?build\s+ok\b|\b(typecheck|tsc|compile|link)\s+(ok|passes|passed|green)\b|\bdev\s+(already\s+)?restarted\b|\brestarted\b[\s\S]{0,40}\bok\b|(\bok\.\s*){2,}/i;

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

function looksFalseDone(text) {
  if (!text || !String(text).trim()) return false;
  return FALSE_DONE_RE.test(String(text));
}

function isGitWriteCommand(cmd) {
  if (!cmd) return false;
  const c = String(cmd);
  if (
    /(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?git(?:\s+-C\s+\S+)*(?:\s+-[a-zA-Z][^\s]*)*\s+(?:commit|push|amend)\b/i.test(
      c
    )
  ) {
    return true;
  }
  if (
    /(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?git\b[^\n;|&]*--no-verify\b/i.test(c)
  ) {
    return true;
  }
  return false;
}

function isDangerousGitWrite(cmd) {
  if (!cmd) return false;
  const c = String(cmd);
  if (/(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?git\b[^\n;|&]*--no-verify\b/i.test(c)) {
    return true;
  }
  if (
    /(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?git(?:\s+-C\s+\S+)*(?:\s+-[a-zA-Z][^\s]*)*\s+push\b[^\n;|&]*\s--force(-with-lease)?\b/i.test(
      c
    ) ||
    /(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?git(?:\s+-C\s+\S+)*(?:\s+-[a-zA-Z][^\s]*)*\s+push\b[^\n;|&]*\s-f\b/i.test(
      c
    )
  ) {
    return true;
  }
  return false;
}

function isDangerousShellCommand(cmd) {
  if (!cmd) return false;
  const c = String(cmd);
  if (
    /(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?rm\b[^\n;|&]*-[^\n;|&]*[rf][^\n;|&]*(\s\/(\s|$|\*)|\s~(\/|\s|$)|\$HOME|\$\{HOME\})/i.test(
      c
    )
  ) {
    return true;
  }
  if (
    /(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?chmod\b[^\n;|&]*\b777\b[^\n;|&]*(\s\/(\s|$)|~|\$HOME)/i.test(
      c
    )
  ) {
    return true;
  }
  if (/(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?mkfs(\.|$|\s)/i.test(c)) {
    return true;
  }
  if (/(?:^|[\n;&|]|&&|\|\|)\s*(?:sudo\s+)?dd\b[^\n;|&]*\bof=\/dev\//i.test(c)) {
    return true;
  }
  if (/\b(curl|wget)\b[\s\S]{0,240}\|\s*(?:sudo\s+)?(ba)?sh\b/i.test(c)) {
    return true;
  }
  return false;
}

function extractCommand(data) {
  if (!data || typeof data !== "object") return "";
  if (typeof data.command === "string") return data.command;
  const ti = data.tool_input || data.toolInput || data.tool_info || {};
  if (typeof ti === "object") {
    return (
      ti.command ||
      ti.cmd ||
      ti.command_line ||
      ti.commandLine ||
      ""
    );
  }
  return "";
}

function extractLastMessage(data) {
  if (!data || typeof data !== "object") return "";
  const ti = data.tool_info || data.toolInfo || {};
  const nested =
    (ti && typeof ti.response === "string" && ti.response) ||
    (ti && typeof ti.last_assistant_message === "string" && ti.last_assistant_message) ||
    "";
  const direct =
    data.last_assistant_message ||
    data.lastAssistantMessage ||
    data.agent_message ||
    data.message ||
    data.summary ||
    data.status ||
    data.response ||
    nested ||
    "";
  if (typeof direct === "string" && direct.trim()) return direct;
  return JSON.stringify(data);
}

module.exports = {
  cardText,
  readStdinJson,
  emit,
  looksFalseDone,
  isGitWriteCommand,
  isDangerousGitWrite,
  isDangerousShellCommand,
  extractCommand,
  extractLastMessage,
};
