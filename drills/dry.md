# Drill — DRY

## Related

Gates: G6 G7. Module: [dry-and-duplication](../modules/dry-and-duplication.md).

## Case A
Two blocks share one tax rule.

- **Wrong:** leave both copies.
- **Right:** one function/config home.

## Case B
Two blocks look alike but will diverge.

- **Wrong:** merge with flags.
- **Right:** keep separate.

## Case C
User asked DRY; you renamed a folder.

- **Wrong:** call it done.
- **Right:** remove real duplicate rules; grep clean.

### Debrief

One shared rule gets one home. Look-alike blocks that will diverge stay separate; a rename is not DRY.
