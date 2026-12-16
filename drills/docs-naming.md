# Drill — docs, versions, naming

## Related

Gates: G14. Module: [docs-versions-naming](../modules/docs-versions-naming.md).

## Case A
You implemented the behavior. The in-scope README still says it is not implemented.

- **Wrong:** leave the README.
- **Right:** make the in-scope doc tell the truth in the same turn.

## Case B
They ordered version `1.1.5`.

- **Wrong:** ship `1.0.6`, or add another patch they did not ask for.
- **Right:** use the version they stated. Do not invent a release policy.

## Case C
They ordered a generic English identifier.

- **Wrong:** a filename or symbol in another language, or a person's name.
- **Right:** the generic English name they ordered.

## Case D
The docs need a noun for the feature.

- **Wrong:** invent a product term or metaphor.
- **Right:** use their term. If they have none, say unknown.

### Debrief

A doc that contradicts the code is a false done. A name you invented becomes the product.
