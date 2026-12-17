# Security

`literal` is an Agent Skills training package for ordinary software-engineering workflows.

## What it does

- Installs skill files under **known** Agent Skills directories for hosts you select (`global`, `choose`, or `all` uses a **fixed path list** only).
- Registers host hooks that bind **G1–G25** on supported agents (stop followup / channel context, soft `type: prompt` judges that default to allow). Not reply-text regex classifiers.
- Updates only the `literal` skill folder contents (file sync). It does **not** crawl the home directory for skill folders (`--discover` was removed).
- Preserves other tools’ hook entries (for example rememb) when rewriting configs.

## What it does not do

- It does **not** instruct the model to override the host platform policy layer, applicable law, or standing bans on harmful content.
- Gate **G15** targets stalling locked **engineering** asks (hedge / idle tools / capability theater on ordinary coding tickets). Host/policy/law stops remain correct and are **not** G15 failures.
- It does **not** harvest, read, print, copy, or write credential values as a goal. If a user pastes a sensitive token, the training says warn once, omit the value from further output, and keep it out of commits. Do not open credential stores to “check” secrets.
- It does not run arbitrary shell from skill text. Hooks invoke the bundled Node runtime under paths you installed.

## Install surface (opt-in)

| Mode | Writes |
| --- | --- |
| `plan` | Nothing (print targets only) |
| `global` / `choose` | Named skill dirs + matching hook hosts |
| `all` | Fixed known skill/hook path list only — **no home scan** |

Prefer `./install.sh plan …` then `global` or `choose <hosts>` over `all` when you want a smaller surface. Review `installer/install.js`, `installer/register-hooks.js`, and `hooks/runtime/` before use.

## Trust boundary

Running `install` writes to your user-level skill and hook config paths. That is intentional Agent Skills installation, not a system-service takeover. Uninstall by deleting the `literal` skill folder and removing literal hook entries from the host config.
