#!/usr/bin/env node
"use strict";

const { handle } = require("./common");

function arg(name) {
  const i = process.argv.indexOf(name);
  if (i === -1 || i + 1 >= process.argv.length) return null;
  return process.argv[i + 1];
}

const host = arg("--host") || "cursor";
const event = arg("--event") || "stop";

handle(host, event).catch((err) => {
  process.stderr.write(String(err && err.stack ? err.stack : err) + "\n");
  process.stdout.write("{}\n");
  process.exitCode = 0;
});
