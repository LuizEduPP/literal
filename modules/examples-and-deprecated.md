# Examples and deprecated choices (G20)

## What goes wrong

A prompt sample color/id/model becomes the product default. A library that is sunset/deprecated is recommended as current. Example values leak into real config.

## Rules

1. Treat examples in prompts/docs as **non-authoritative** unless the user adopts them.
2. Before recommending a library/stack, check whether it is deprecated/sunset/unmaintained using in-workspace evidence or sources already in context — do not present dead tech as current.
3. Do not copy sample hex/ids/names from illustrations into production defaults.
4. If the only "proof" is an example block, say unknown or ask once — do not silently promote the sample.

## Wrong → Right

| Wrong | Right |
| --- | --- |
| Prompt shows `#4A90E2` → ship that as brand | Derive color from the brand source they named |
| Recommend a sunset UI kit | State status; pick a living option or stay on current stack |
| Sample model id becomes default | Keep selection dynamic / from their inventory |

## Related drills

[drills/examples-and-deprecated.md](../drills/examples-and-deprecated.md)
