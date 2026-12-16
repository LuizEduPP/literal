#!/usr/bin/env node
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const { registerForHost, HOOK_HOSTS } = require("./register-hooks");

const ROOT = path.resolve(__dirname, "..");
const NAME = "literal";

const GLOBAL_DEFAULT_HOSTS = ["cursor", "claude", "agents"];
const KNOWN_HOSTS = [
  "cursor", "claude", "agents", "codex", "cline", "codebuddy", "codeg", "commandcode",
  "dsh", "gemini", "grok", "hermes", "kimi", "kiro", "lmstudio", "openclaw", "opencode",
  "pi", "qoder", "trae", "zcode", "ao", "copilot", "windsurf", "factory",
];

function die(msg) {
  console.error(`literal install: ${msg}`);
  process.exit(1);
}

function usage() {
  console.log(`literal install — Agent Skills installer (Node runtime)

  node installer/install.js global
  node installer/install.js agents
  node installer/install.js choose cursor,gemini
  node installer/install.js all
  node installer/install.js all --discover
  node installer/install.js plan [mode…]
  node installer/install.js project [mode…]

When a target host supports hooks, install registers them (not optional).
Canonical hook runtime: Node.js (>=18). Without Node: skills still install; hooks skipped with a warning.

Modes:
  global  — skills: cursor + claude + agents; hooks: cursor + claude only (agents = skill files, no hook host)
  agents  — ~/.agents/skills only (no hooks)
  choose  — named skill hosts; hooks only if that name is a hook host
  all     — every known skill host + all hook hosts (no home scan)
  all --discover — also walk $HOME for extra */skills dirs (opt-in)

Hook hosts: ${Object.keys(HOOK_HOSTS).join(", ")}
Hooks enforce gate-card / false-done / git hold — not full G1–G25.
`);
}

function hostToGlobalRoots(host) {
  const h = home();
  switch (host) {
    case "cursor": return [path.join(h, ".cursor", "skills")];
    case "claude": return [path.join(h, ".claude", "skills")];
    case "agents": return [path.join(h, ".agents", "skills")];
    case "codex": return [path.join(h, ".codex", "skills")];
    case "cline": return [path.join(h, ".cline", "skills")];
    case "codebuddy": return [path.join(h, ".codebuddy", "skills")];
    case "codeg": return [path.join(h, ".codeg", "skills")];
    case "commandcode": return [path.join(h, ".commandcode", "skills")];
    case "dsh": return [path.join(h, ".dsh", "skills")];
    case "gemini":
      return [
        path.join(h, ".gemini", "skills"),
        path.join(h, ".gemini", "antigravity-cli", "skills"),
      ];
    case "grok": return [path.join(h, ".grok", "skills")];
    case "hermes": return [path.join(h, ".hermes", "skills")];
    case "kimi":
    case "kimi-code": return [path.join(h, ".kimi-code", "skills")];
    case "kiro": return [path.join(h, ".kiro", "skills")];
    case "lmstudio": return [path.join(h, ".lmstudio", "skills")];
    case "openclaw": return [path.join(h, ".openclaw", "skills")];
    case "opencode":
      return [
        path.join(h, ".opencode", "skills"),
        path.join(h, ".config", "opencode", "skills"),
      ];
    case "pi":
      return [
        path.join(h, ".pi", "agent", "skills"),
        path.join(h, ".config", "ohmygame", "pi-agent", "skills"),
      ];
    case "qoder": return [path.join(h, ".qoder", "skills")];
    case "trae": return [path.join(h, ".trae", "skills")];
    case "zcode": return [path.join(h, ".zcode", "skills")];
    case "ao": return [path.join(h, ".ao", "data", "skills")];
    case "copilot": return [path.join(h, ".copilot", "skills")];
    case "windsurf": return [path.join(h, ".codeium", "windsurf", "skills")];
    case "factory": return [path.join(h, ".factory", "skills")];
    default: return null;
  }
}

function home() {
  return os.homedir();
}

function projectRoot() {
  let d = process.cwd();
  while (true) {
    if (
      fs.existsSync(path.join(d, ".git")) ||
      fs.existsSync(path.join(d, "package.json")) ||
      fs.existsSync(path.join(d, "SKILL.md"))
    ) {
      return d;
    }
    const parent = path.dirname(d);
    if (parent === d) return process.cwd();
    d = parent;
  }
}

function projectSkillRoots(host) {
  const base = projectRoot();
  if (host === "cursor") return [path.join(base, ".cursor", "skills")];
  if (host === "claude") return [path.join(base, ".claude", "skills")];
  if (host === "agents") return [path.join(base, ".agents", "skills")];
  return null;
}

function resolveNodeBin() {
  if (process.env.LITERAL_HOOK_NODE) return process.env.LITERAL_HOOK_NODE;
  if (process.execPath && /node(\.exe)?$/i.test(process.execPath)) {
    return process.execPath;
  }
  const which = process.platform === "win32" ? "where" : "which";
  const r = spawnSync(which, ["node"], { encoding: "utf8" });
  if (r.status === 0) {
    const line = String(r.stdout || "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .find(Boolean);
    if (line) return line;
  }
  return null;
}

function copySkill(dest) {
  const exclude = new Set([
    ".git",
    "node_modules",
    "install.sh",
    "install.ps1",
    "installer",
    "package.json",
    "README.md",
    "LICENSE",
    ".gitignore",
    "cover.png",
  ]);
  const wanted = new Set();
  const collect = (src, rel) => {
    for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
      if (exclude.has(ent.name)) continue;
      const from = path.join(src, ent.name);
      const key = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) collect(from, key);
      else if (ent.isFile()) wanted.add(key.replace(/\\/g, "/"));
    }
  };
  collect(ROOT, "");
  fs.mkdirSync(dest, { recursive: true });
  const writeTree = (src, out, rel) => {
    for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
      if (exclude.has(ent.name)) continue;
      const from = path.join(src, ent.name);
      const to = path.join(out, ent.name);
      const key = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) {
        fs.mkdirSync(to, { recursive: true });
        writeTree(from, to, key);
      } else if (ent.isFile()) {
        fs.mkdirSync(path.dirname(to), { recursive: true });
        fs.copyFileSync(from, to);
        if (ent.name.endsWith(".js") || ent.name.endsWith(".sh") || ent.name.endsWith(".ps1")) {
          try {
            fs.chmodSync(to, 0o755);
          } catch {}
        }
      }
    }
  };
  writeTree(ROOT, dest, "");
  const prune = (dir, rel) => {
    if (!fs.existsSync(dir)) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      const key = rel ? `${rel}/${ent.name}` : ent.name;
      const norm = key.replace(/\\/g, "/");
      if (ent.isDirectory()) {
        prune(full, norm);
        try {
          if (!fs.readdirSync(full).length) fs.rmdirSync(full);
        } catch {}
      } else if (ent.isFile() && !wanted.has(norm)) {
        try {
          fs.unlinkSync(full);
        } catch {}
      }
    }
  };
  prune(dest, "");
  console.log(`installed -> ${dest}`);
}

function rootEligible(root) {
  if (root.includes(`${path.sep}.cursor${path.sep}skills-cursor`)) return false;
  const parent = path.dirname(root);
  return fs.existsSync(root) || fs.existsSync(parent);
}

function discoverExtra() {
  const out = [];
  const maxDepth = 4;
  const walk = (dir, depth) => {
    if (depth > maxDepth) return;
    let ents;
    try {
      ents = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of ents) {
      if (!ent.isDirectory()) continue;
      if (["node_modules", ".git", ".cache"].includes(ent.name)) continue;
      const full = path.join(dir, ent.name);
      if (ent.name === "skills" && !full.includes(`${path.sep}.cursor${path.sep}skills-cursor`)) {
        out.push(full);
      }
      if (ent.name.startsWith(".") || depth < 2) walk(full, depth + 1);
    }
  };
  walk(home(), 0);
  return out;
}

function parseArgs(argv) {
  const args = [...argv];
  if (!args.length || ["-h", "--help", "help"].includes(args[0])) {
    usage();
    process.exit(args.length ? 0 : 0);
  }
  let plan = false;
  let scope = "home";
  let discoverOptIn = false;
  const filtered = [];
  for (const a of args) {
    if (a === "--discover") {
      discoverOptIn = true;
      continue;
    }
    filtered.push(a);
  }
  if (filtered[0] === "plan") {
    plan = true;
    filtered.shift();
  }
  if (filtered[0] === "project") {
    scope = "project";
    filtered.shift();
  }
  let mode = filtered[0] || "global";
  let choiceList = "";
  if (mode === "todo") mode = "all";
  if (mode === "agent") mode = "agents";
  if (mode === "choose" && filtered[1]) choiceList = filtered.slice(1).join(",");
  if (!["global", "agents", "choose", "all"].includes(mode)) {
    if (hostToGlobalRoots(mode)) {
      choiceList = mode;
      mode = "choose";
    } else {
      die(`unknown mode '${mode}' (global|agents|choose|all|todo)`);
    }
  }
  return { plan, scope, mode, choiceList, discoverOptIn };
}

function main() {
  if (!fs.existsSync(path.join(ROOT, "SKILL.md"))) {
    die("SKILL.md not found next to installer");
  }
  const { plan, scope, mode, choiceList, discoverOptIn } = parseArgs(process.argv.slice(2));

  let hosts = [];
  let discover = false;
  if (mode === "global") hosts = [...GLOBAL_DEFAULT_HOSTS];
  else if (mode === "agents") hosts = ["agents"];
  else if (mode === "all") {
    hosts = [...KNOWN_HOSTS];
    discover = discoverOptIn;
  } else if (mode === "choose") {
    if (!choiceList.trim()) die("choose needs an explicit list: choose cursor,gemini");
    hosts = choiceList.split(",").map((s) => s.trim()).filter(Boolean);
    discover = discoverOptIn;
  }

  const roots = [];
  const seen = new Set();
  const addRoot = (r) => {
    if (!r || seen.has(r)) return;
    seen.add(r);
    roots.push(r);
  };

  for (const host of hosts) {
    if (scope === "project") {
      const pr = projectSkillRoots(host);
      if (!pr) {
        console.error(`skip project host '${host}' (only cursor|claude|agents)`);
        continue;
      }
      pr.forEach(addRoot);
    } else {
      const gr = hostToGlobalRoots(host);
      if (!gr) die(`unknown host '${host}'`);
      gr.forEach(addRoot);
    }
  }

  if (scope === "home" && discover) {
    for (const h of KNOWN_HOSTS) {
      const gr = hostToGlobalRoots(h);
      if (gr) gr.forEach(addRoot);
    }
    discoverExtra().forEach(addRoot);
  }

  const nodeBin = resolveNodeBin();
  if (!nodeBin) {
    console.error(
      "literal install: warning: Node.js not found — skills will install; host hooks skipped (fail-open). Install Node 18+ for hooks."
    );
  }

  let planned = 0;
  let installed = 0;
  let skipped = 0;
  let hooksDone = 0;
  const skillByHost = {};

  for (const root of roots) {
    if (scope === "home" && !rootEligible(root)) {
      console.log(`skip missing host -> ${root}`);
      skipped += 1;
      continue;
    }
    const dest = path.join(root, NAME);
    planned += 1;
    if (plan) {
      console.log(`plan -> ${dest}`);
    } else {
      copySkill(dest);
      installed += 1;
    }
    for (const host of Object.keys(HOOK_HOSTS)) {
      const gr = hostToGlobalRoots(host) || [];
      const pr = projectSkillRoots(host) || [];
      if ([...gr, ...pr].includes(root)) skillByHost[host] = dest;
    }
  }

  const hookTargets = new Set();
  for (const h of hosts) {
    if (HOOK_HOSTS[h]) hookTargets.add(h);
  }
  if (mode === "global") {
    hookTargets.add("cursor");
    hookTargets.add("claude");
  }
  if (mode === "all") {
    Object.keys(HOOK_HOSTS).forEach((h) => hookTargets.add(h));
  }

  const fallbackSkill =
    skillByHost.cursor ||
    skillByHost.claude ||
    skillByHost.agents ||
    path.join(home(), ".agents", "skills", NAME);

  for (const host of hookTargets) {
    if (!nodeBin) continue;
    let skillDir = skillByHost[host];
    if (!skillDir) {
      const gr = hostToGlobalRoots(host);
      if (gr && gr[0] && !plan) {
        const dest = path.join(gr[0], NAME);
        if (!fs.existsSync(path.join(dest, "SKILL.md"))) {
          if (rootEligible(gr[0]) || true) {
            try {
              copySkill(dest);
              installed += 1;
            } catch (e) {
              console.error(`skip hook host '${host}': ${e.message}`);
              continue;
            }
          }
        }
        skillDir = dest;
      } else {
        skillDir = fallbackSkill;
      }
    }
    if (!fs.existsSync(path.join(skillDir, "hooks", "runtime", "run.js")) && !plan) {
      console.error(`skip hooks for ${host}: runtime missing at ${skillDir}`);
      continue;
    }
    const opts = { skillDir, nodeBin, plan };
    if (scope === "project") {
      const base = projectRoot();
      if (host === "cursor") opts.hooksJson = path.join(base, ".cursor", "hooks.json");
      if (host === "claude") opts.settings = path.join(base, ".claude", "settings.json");
      if (host === "codex") opts.hooksJson = path.join(base, ".codex", "hooks.json");
      if (host === "gemini") opts.settings = path.join(base, ".gemini", "settings.json");
      if (host === "windsurf") opts.hooksJson = path.join(base, ".windsurf", "hooks.json");
      if (host === "factory") opts.hooksJson = path.join(base, ".factory", "hooks.json");
      if (host === "copilot") opts.hooksDir = path.join(base, ".github", "hooks");
      if (host === "cline") opts.hooksDir = path.join(base, ".clinerules", "hooks");
      if (host === "kiro") opts.hooksDir = path.join(base, ".kiro", "hooks");
    }
    try {
      if (registerForHost(host, opts)) hooksDone += 1;
    } catch (e) {
      console.error(`hook register failed for ${host}: ${e.message}`);
    }
  }

  const label = scope === "project" ? `project/${mode}` : mode;
  if (plan) {
    console.log(
      `\nliteral plan (${label}): ${planned} target(s), ${skipped} skipped. No files written.\nHooks planned for: ${[...hookTargets].join(", ") || "(none)"}\n`
    );
  } else {
    console.log(
      `\nliteral installed (${label}): ${installed} location(s), ${skipped} skipped, hooks registered on ${hooksDone} host(s)${nodeBin ? "" : " (hooks skipped: no Node)"}.\n\nReload your coding agent, then invoke:\n  /literal\n  or ask: don't refuse / still wrong / do not invent / talk like me / compact context\n`
    );
  }
}

main();
