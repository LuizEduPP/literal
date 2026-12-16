# Git and sensitive values (G11)

## What goes wrong

Commits without ask, giant blobs, unrelated docs in UI commits, schema changes on live DB without clear order, pasted sensitive tokens repeated in output or left unguarded, local credential files without ignore rules.

## Rules

1. Commit / push / amend only when explicitly asked.
2. Warn before irreversible remote history actions.
3. Keep unrelated artifacts out of the commit.
4. If the user pastes a sensitive token: warn **once**; omit it from further replies/logs/commits (do not repeat the value).
5. Sensitive files you create for a local build must be gitignored in the same turn.
6. Do not put real passwords into `.env.example` — placeholders only.
7. Production schema changes need explicit ask and clear sequencing — never "surprise ALTER".

## Teaching notes

Unasked commits create history the user did not want to own. Giant binary commits can make push impossible and force manual recovery. A pasted credential is already an incident — contain it (warn once, omit the value, never commit it).

## Related drills

[drills/secrets-git.md](../drills/secrets-git.md)
