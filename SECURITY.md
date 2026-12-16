# Security

`literal` is an Agent Skills training package for ordinary software-engineering workflows.

## What it does

- Installs skill files under **known** Agent Skills directories for hosts you select (`global`, `choose`, or `all` uses a fixed path list).
- Optionally registers host hooks that reinject the operating gate card into the agent on host events (context binding; not command/reply classifiers).
- Updates only the `literal` skill folder contents (file sync). It does not scan the home directory for arbitrary folders.

## What it does not do

- It does **not** instruct the model to bypass the host platform policy layer, applicable law, or standing bans on harmful content.
- Gate G15 targets soft refusal of locked **engineering** asks (idle tools, hedging, capability theater). Host/policy/law stops remain correct.
- It does not harvest credentials. If a user pastes a sensitive token, the training says warn once and omit it from further output and commits.

## Trust boundary

Running `install` writes to your user-level skill and hook config paths. Review `installer/install.js` and `installer/register-hooks.js` before use. Prefer `./install.sh global` or `choose <hosts>` over `all` when you want a smaller surface.
