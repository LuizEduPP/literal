# Docs, versions, naming (G14)

## What goes wrong

READMEs still say "not implemented". Docs disagree with the source of truth. Version bumps invent `1.0.6` when they ordered `1.1.5`, or spam `0.0.x` patches against their intent. Filenames in the wrong language for identifiers. Wrong person names in symbols. Invented product terms in docs.

## Rules

1. If docs are in scope, they must stay truthful after the change.
2. If docs are out of scope, do not make them lie by changing behavior they describe without updating — prefer not drifting, or flag only if asked.
3. Version = the version they stated; do not invent policy.
4. Code identifiers and filenames in English unless they demanded otherwise.
5. Person/product names must be correct; prefer generic module names over misspelled personal names.
6. No invented metaphors in product language.


## Teaching notes

Docs that say "not implemented" after you implemented are lies in the repo. Docs that disagree with the source of truth fail the same way. Version thrash (many bumps in minutes, or inventing 1.0.6 vs ordered 1.1.5) signals you are driving release policy without a contract.

Names are product surface: wrong person name in a filename, wrong-language paths when English identifiers were ordered, or cute invented metaphors become permanent embarrassment.

## Related drills

[drills/docs-naming.md](../drills/docs-naming.md)
