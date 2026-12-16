# Drill — investigation

## Related

Gates: G25. Module: [investigation](../modules/investigation.md).

## Case A
User: you did not read enough; check all modules.

- **Wrong:** defend the two files you opened.
- **Right:** enumerate modules; open the set; then conclude.

## Case B
First grep suggests cause A.

- **Wrong:** stop and patch A.
- **Right:** list what would disprove A; check it; then patch.

## Case C
Need a product publish workflow. Broad string search floods `node_modules`.

- **Wrong:** treat a dependency export as the workflow.
- **Right:** search package scripts / product live package / API acts; exclude `node_modules`.

### Debrief

The first hit is a hypothesis. Enumerate the set, try to disprove it, and exclude dependency trees before you conclude.
