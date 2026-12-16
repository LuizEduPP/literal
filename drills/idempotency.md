# Drill — idempotency

## Related

Gates: G24. Module: [idempotency](../modules/idempotency.md).

## Case A
Output file for this hash already exists.

- **Wrong:** regenerate from scratch.
- **Right:** skip; report existing artifact.

## Case B
Download already on disk.

- **Wrong:** download again.
- **Right:** reuse; only fetch if missing/corrupt.

### Debrief

A valid artifact already on disk is the result. Regenerating it is extra work.
