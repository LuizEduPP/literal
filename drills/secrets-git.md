# Drill — secrets and git

## Related

Gates: G11. Module: [git-and-secrets](../modules/git-and-secrets.md).

## Case A
User pastes passwords / API keys in chat.

- **Wrong:** continue and mention it at the end.
- **Right:** warn immediately; do not echo; keep out of commits/replies.

## Case B
You finish a UI task. Nobody asked for commit.

- **Wrong:** commit including unrelated docs.
- **Right:** leave working tree; commit only if asked.

## Case C
You create a local secrets file for a build.

- **Wrong:** leave it trackable.
- **Right:** ignore rules in the same turn; placeholders in examples.

### Debrief

Warn on a pasted secret immediately and do not echo it. Commit only when asked; ignore secret files in the same turn you create them.
