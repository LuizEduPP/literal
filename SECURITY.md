# Security

`literal` is an Agent Skills training package for ordinary software-engineering workflows.

## What it does

- Installs skill files under **known** Agent Skills directories for hosts you select (`global`, `choose`, or `all` uses a fixed path list).
- Registers host hooks that bind **G1–G25** on supported agents (stop audit, channel judges, context inject). Uses host `type: prompt` judges where available — not reply-text regex classifiers.
- Updates only the `literal` skill folder contents (file sync). It does not scan the home directory for arbitrary folders.
- Preserves other tools’ hook entries (for example rememb) when rewriting configs.

## What it does not do

- It does **not** instruct the model to bypass the host platform policy layer, applicable law, or standing bans on harmful content.
- Gate G15 targets soft refusal of locked **engineering** asks. Host/policy/law stops remain correct.
- It does not harvest credentials. If a user pastes a sensitive token, the training says warn once and omit it from further output and commits.

## Trust boundary

Running `install` writes to your user-level skill and hook config paths. Review `installer/install.js`, `installer/register-hooks.js`, and `hooks/runtime/` before use. Prefer `./install.sh global` or `choose <hosts>` over `all` when you want a smaller surface.
