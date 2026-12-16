#!/usr/bin/env node
"use strict";

const { cardText, readStdinJson, injectGates } = require("./common");

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  if (i >= 0 && process.argv[i + 1]) return process.argv[i + 1];
  return fallback;
}

const host = (arg("--host", process.env.LITERAL_HOOK_HOST || "claude") || "").toLowerCase();
const event = (arg("--event", process.env.LITERAL_HOOK_EVENT || "") || "").toLowerCase();

readStdinJson();
injectGates(host, event.replace(/_/g, "-"), cardText());
