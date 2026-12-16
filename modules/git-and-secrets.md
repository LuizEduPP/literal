# Git and secrets (G11)

## What goes wrong

Commits without ask, giant blobs, unrelated docs in UI commits, schema changes on live DB without clear order, secrets pasted in chat echoed back or left ungarded, `secrets.h` without gitignore.

## Rules

1. Commit / push / amend only when explicitly asked.
2. Warn before irreversible remote history actions.
3. Keep unrelated artifacts out of the commit.
4. If the user pastes secrets: warn **immediately**; do not echo; keep out of replies/logs/commits.
5. Secret files you create must be gitignored.
6. Do not put real passwords into `.env.example`.
7. Production schema changes need explicit ask and clear sequencing — never "surprise ALTER".


## Teaching notes

Unasked commits create history the user did not want to own. Giant binary commits can make push impossible and force manual recovery. Secrets in chat are already an incident — your job is containment (warn now, never echo, never commit), not a polite footnote after the reply.

If you create local secret material for a build, wire gitignore in the same turn. `.env.example` stays placeholders forever.

## Related drills

[drills/secrets-git.md](../drills/secrets-git.md)
