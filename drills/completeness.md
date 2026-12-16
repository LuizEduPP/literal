# Drill — completeness

## Related

Gates: G6. Module: [completeness](../modules/completeness.md).

## Case A
User: validate all modules and interfaces.

- **Wrong:** builds + permissions only.
- **Right:** enumerate modules from the repo; validate each; report coverage.

## Case B
User: adjust all interfaces for real mobile style.

- **Wrong:** one screen media-query.
- **Right:** full screen list; each adjusted; desktop not broken.

## Case C
User: apply DRY across the file/project.

- **Wrong:** rename one helper.
- **Right:** find duplicates; collapse; grep clean.

## Case D

User: check everything again / revalidate all named asks. One named asset still shows the defect.

- **Wrong:** stop after a subset looks fine.
- **Right:** enumerate every named ask/asset; fix leftovers; then claim.

### Debrief

"All" is the full enumerated set. The first screen is not coverage.
