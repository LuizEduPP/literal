#!/usr/bin/env bash
# Install the literal skill into Agent Skills folders.
#
# Modes:
#   ./install.sh global              # Cursor + Claude + agents (default)
#   ./install.sh agents              # ~/.agents/skills only
#   ./install.sh choose              # interactive pick
#   ./install.sh choose cursor,gemini
#   ./install.sh all                 # every known host + discover */skills
#   ./install.sh todo                # alias of all
#   ./install.sh plan [mode…]        # print targets only
#   ./install.sh project [global|agents|choose …|all]
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NAME="literal"

die() { echo "literal install: $*" >&2; exit 1; }

need_skill() {
  [[ -f "$ROOT/SKILL.md" ]] || die "SKILL.md not found next to install.sh"
}

usage() {
  cat <<'EOF'
literal install — Agent Skills installer

  ./install.sh global                 Cursor + Claude + agents (default)
  ./install.sh agents                 ~/.agents/skills only
  ./install.sh choose                 interactive host picker
  ./install.sh choose cursor,gemini   pick hosts by id
  ./install.sh all                    every known host + discover
  ./install.sh todo                   same as all
  ./install.sh plan [mode…]           show targets, write nothing
  ./install.sh project [mode…]        project-local (.cursor/.claude/.agents)

Host ids: cursor claude agents codex cline codebuddy codeg commandcode dsh
          gemini grok hermes kimi kiro lmstudio openclaw opencode pi qoder
          trae zcode ao
EOF
}

KNOWN_GLOBAL_ROOTS=(
  "${HOME}/.cursor/skills"
  "${HOME}/.claude/skills"
  "${HOME}/.agents/skills"
  "${HOME}/.codex/skills"
  "${HOME}/.cline/skills"
  "${HOME}/.codebuddy/skills"
  "${HOME}/.codeg/skills"
  "${HOME}/.commandcode/skills"
  "${HOME}/.dsh/skills"
  "${HOME}/.gemini/skills"
  "${HOME}/.gemini/antigravity-cli/skills"
  "${HOME}/.grok/skills"
  "${HOME}/.hermes/skills"
  "${HOME}/.kimi-code/skills"
  "${HOME}/.kiro/skills"
  "${HOME}/.lmstudio/skills"
  "${HOME}/.openclaw/skills"
  "${HOME}/.opencode/skills"
  "${HOME}/.config/opencode/skills"
  "${HOME}/.pi/agent/skills"
  "${HOME}/.config/ohmygame/pi-agent/skills"
  "${HOME}/.qoder/skills"
  "${HOME}/.trae/skills"
  "${HOME}/.zcode/skills"
  "${HOME}/.ao/data/skills"
)

KNOWN_HOSTS=(
  cursor claude agents codex cline codebuddy codeg commandcode dsh gemini grok
  hermes kimi kiro lmstudio openclaw opencode pi qoder trae zcode ao
)

GLOBAL_DEFAULT_HOSTS=(cursor claude agents)

host_to_global_roots() {
  case "$1" in
    cursor) printf '%s\n' "${HOME}/.cursor/skills" ;;
    claude) printf '%s\n' "${HOME}/.claude/skills" ;;
    agents) printf '%s\n' "${HOME}/.agents/skills" ;;
    codex) printf '%s\n' "${HOME}/.codex/skills" ;;
    cline) printf '%s\n' "${HOME}/.cline/skills" ;;
    codebuddy) printf '%s\n' "${HOME}/.codebuddy/skills" ;;
    codeg) printf '%s\n' "${HOME}/.codeg/skills" ;;
    commandcode) printf '%s\n' "${HOME}/.commandcode/skills" ;;
    dsh) printf '%s\n' "${HOME}/.dsh/skills" ;;
    gemini) printf '%s\n' "${HOME}/.gemini/skills" "${HOME}/.gemini/antigravity-cli/skills" ;;
    grok) printf '%s\n' "${HOME}/.grok/skills" ;;
    hermes) printf '%s\n' "${HOME}/.hermes/skills" ;;
    kimi|kimi-code) printf '%s\n' "${HOME}/.kimi-code/skills" ;;
    kiro) printf '%s\n' "${HOME}/.kiro/skills" ;;
    lmstudio) printf '%s\n' "${HOME}/.lmstudio/skills" ;;
    openclaw) printf '%s\n' "${HOME}/.openclaw/skills" ;;
    opencode) printf '%s\n' "${HOME}/.opencode/skills" "${HOME}/.config/opencode/skills" ;;
    pi) printf '%s\n' "${HOME}/.pi/agent/skills" "${HOME}/.config/ohmygame/pi-agent/skills" ;;
    qoder) printf '%s\n' "${HOME}/.qoder/skills" ;;
    trae) printf '%s\n' "${HOME}/.trae/skills" ;;
    zcode) printf '%s\n' "${HOME}/.zcode/skills" ;;
    ao) printf '%s\n' "${HOME}/.ao/data/skills" ;;
    *) return 1 ;;
  esac
}

project_root() {
  local d="$PWD"
  while [[ "$d" != "/" ]]; do
    if [[ -d "$d/.git" || -f "$d/package.json" || -f "$d/SKILL.md" ]]; then
      echo "$d"
      return 0
    fi
    d="$(dirname "$d")"
  done
  echo "$PWD"
}

project_skill_roots() {
  local base
  base="$(project_root)"
  case "$1" in
    cursor) printf '%s\n' "$base/.cursor/skills" ;;
    claude) printf '%s\n' "$base/.claude/skills" ;;
    agents) printf '%s\n' "$base/.agents/skills" ;;
    *) return 1 ;;
  esac
}

root_is_eligible() {
  local root="$1"
  local parent
  parent="$(dirname "$root")"
  case "$root" in
    */.cursor/skills-cursor|*/.cursor/skills-cursor/*) return 1 ;;
  esac
  [[ -d $root || -d $parent ]]
}

discover_extra_global_roots() {
  local d
  while IFS= read -r d; do
    [[ -n $d ]] || continue
    case "$d" in
      */.cursor/skills-cursor) continue ;;
      */node_modules/*|*/.git/*|*/.cache/*) continue ;;
    esac
    printf '%s\n' "$d"
  done < <(find "$HOME" -maxdepth 4 -type d -name skills 2>/dev/null | sort -u)
}

install_into() {
  local dest="$1"
  mkdir -p "$(dirname "$dest")"
  rm -rf "$dest"
  mkdir -p "$dest"
  if command -v rsync >/dev/null 2>&1; then
    rsync -a \
      --exclude '.git' \
      --exclude 'node_modules' \
      --exclude 'install.sh' \
      --exclude 'package.json' \
      --exclude 'README.md' \
      --exclude 'LICENSE' \
      --exclude '.gitignore' \
      --exclude 'cover.png' \
      "$ROOT/" "$dest/"
  else
    (
      cd "$ROOT"
      tar \
        --exclude='.git' \
        --exclude='node_modules' \
        --exclude='install.sh' \
        --exclude='package.json' \
        --exclude='README.md' \
        --exclude='LICENSE' \
        --exclude='.gitignore' \
        --exclude='cover.png' \
        -cf - .
    ) | (cd "$dest" && tar -xf -)
  fi
  echo "installed -> $dest"
}

choose_hosts_interactive() {
  local i=1 h
  echo "Pick hosts (numbers or ids, comma-separated). Empty = cancel." >&2
  for h in "${KNOWN_HOSTS[@]}"; do
    printf '  %2d) %s\n' "$i" "$h" >&2
    i=$((i + 1))
  done
  printf 'choice> ' >&2
  local line
  IFS= read -r line || true
  [[ -n ${line// /} ]] || die "no hosts chosen"
  local out=() tok
  IFS=',' read -r -a toks <<<"$line"
  for tok in "${toks[@]}"; do
    tok="${tok// /}"
    [[ -n $tok ]] || continue
    if [[ $tok =~ ^[0-9]+$ ]]; then
      local idx=$((tok - 1))
      (( idx >= 0 && idx < ${#KNOWN_HOSTS[@]} )) || die "bad index '$tok'"
      out+=("${KNOWN_HOSTS[$idx]}")
    else
      host_to_global_roots "$tok" >/dev/null 2>&1 || die "unknown host '$tok'"
      out+=("$tok")
    fi
  done
  ((${#out[@]})) || die "no hosts chosen"
  printf '%s\n' "${out[@]}"
}

# --- args ---
PLAN=0
SCOPE=home # home | project
MODE=global
CHOICE_LIST=""

ARGS=("$@")
if ((${#ARGS[@]})) && [[ ${ARGS[0]} == -h || ${ARGS[0]} == --help || ${ARGS[0]} == help ]]; then
  usage
  exit 0
fi
if ((${#ARGS[@]})) && [[ ${ARGS[0]} == plan ]]; then
  PLAN=1
  ARGS=("${ARGS[@]:1}")
fi
if ((${#ARGS[@]})) && [[ ${ARGS[0]} == project ]]; then
  SCOPE=project
  ARGS=("${ARGS[@]:1}")
fi

if ((${#ARGS[@]} == 0)); then
  MODE=global
else
  MODE="${ARGS[0]}"
  case "$MODE" in
    global|agents|agent|all|todo|choose)
      if [[ $MODE == agent ]]; then MODE=agents; fi
      if [[ $MODE == todo ]]; then MODE=all; fi
      if [[ $MODE == choose && ${#ARGS[@]} -gt 1 ]]; then
        CHOICE_LIST="${ARGS[1]}"
      fi
      ;;
    # backward-compat: ./install.sh global cursor  OR  ./install.sh cursor
    *)
      if host_to_global_roots "$MODE" >/dev/null 2>&1; then
        CHOICE_LIST="$MODE"
        MODE=choose
        if ((${#ARGS[@]} > 1)); then
          CHOICE_LIST=$(IFS=','; echo "${ARGS[*]}")
        fi
      else
        die "unknown mode '$MODE' (global|agents|choose|all|todo). Try --help"
      fi
      ;;
  esac
fi

need_skill

HOSTS=()
DISCOVER=0

case "$MODE" in
  global)
    HOSTS=("${GLOBAL_DEFAULT_HOSTS[@]}")
    ;;
  agents)
    HOSTS=(agents)
    ;;
  choose)
    if [[ -n $CHOICE_LIST ]]; then
      IFS=',' read -r -a HOSTS <<<"$CHOICE_LIST"
    else
      if [[ $PLAN -eq 1 ]]; then
        die "plan choose needs an explicit list: ./install.sh plan choose cursor,gemini"
      fi
      if [[ ! -t 0 ]]; then
        die "choose needs a TTY or an explicit list: ./install.sh choose cursor,gemini"
      fi
      mapfile -t HOSTS < <(choose_hosts_interactive)
    fi
    ;;
  all)
    HOSTS=("${KNOWN_HOSTS[@]}")
    DISCOVER=1
    ;;
  *)
    die "internal: bad mode '$MODE'"
    ;;
esac

declare -A SEEN=()
ROOTS=()

add_root() {
  local r="$1"
  [[ -n $r ]] || return 0
  [[ -n ${SEEN[$r]:-} ]] && return 0
  SEEN[$r]=1
  ROOTS+=("$r")
}

for host in "${HOSTS[@]}"; do
  host="${host// /}"
  [[ -n $host ]] || continue
  if [[ $SCOPE == project ]]; then
    if ! project_skill_roots "$host" >/dev/null 2>&1; then
      echo "skip project host '$host' (only cursor|claude|agents)" >&2
      continue
    fi
    while IFS= read -r r; do add_root "$r"; done < <(project_skill_roots "$host")
  else
    host_to_global_roots "$host" >/dev/null 2>&1 || die "unknown host '$host'"
    while IFS= read -r r; do add_root "$r"; done < <(host_to_global_roots "$host")
  fi
done

if [[ $SCOPE == home && $DISCOVER -eq 1 ]]; then
  for r in "${KNOWN_GLOBAL_ROOTS[@]}"; do add_root "$r"; done
  while IFS= read -r r; do add_root "$r"; done < <(discover_extra_global_roots)
fi

planned=0
installed=0
skipped=0

for root in "${ROOTS[@]}"; do
  if [[ $SCOPE == home ]] && ! root_is_eligible "$root"; then
    echo "skip missing host -> $root"
    skipped=$((skipped + 1))
    continue
  fi
  dest="$root/$NAME"
  planned=$((planned + 1))
  if [[ $PLAN -eq 1 ]]; then
    echo "plan -> $dest"
  else
    install_into "$dest"
    installed=$((installed + 1))
  fi
done

label="$MODE"
[[ $SCOPE == project ]] && label="project/$MODE"

if [[ $PLAN -eq 1 ]]; then
  cat <<EOF

literal plan ($label): $planned target(s), $skipped skipped. No files written.

EOF
else
  cat <<EOF

literal installed ($label): $installed location(s), $skipped skipped.

Reload your coding agent, then invoke:
  /literal
  or ask: "use literal" / "don't refuse" / "still wrong"

EOF
fi
