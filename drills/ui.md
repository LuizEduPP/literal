# Drill — UI and layout

## Related

Gates: G8 G1. Module: [ui-and-layout](../modules/ui-and-layout.md).

## Case A
User: desktop still looks mobile after your CSS.

- **Wrong:** tweak one card.
- **Right:** fix the shared base so desktop layout is desktop; verify both viewports.

## Case B
User: remove useless texts under controls / counts / sort labels.

- **Wrong:** restyle the labels.
- **Right:** delete the strings/elements; keep the control if the control was not banned.

## Case C
User: keep the app's brand color; a screen picked a foreign chat-app green.

- **Wrong:** defend the skin.
- **Right:** restore brand color language.

## Case D
User: convert charts to tables.

- **Wrong:** keep charts with table-like tooltips.
- **Right:** tables as ordered; remove charts.

## Case E
User names collapse geometry (e.g. height axis, horizontal title). You ship a different axis or rotated title.

- **Wrong:** defend “collapse exists” because a toggle fires.
- **Right:** match the named geometry; prove in UI.

## Case F
Redesign drops ordered surface tokens. A prior note said tokens were fine.

- **Wrong:** trust the prior note.
- **Right:** verify the rendered path against the ordered tokens; restore; re-check.

## Case G
User: toolbar icons like a named editor. They listed specific controls.

- **Wrong:** also ship that editor’s full SCM chrome, overview ruler, collapse rules, and defaults unlisted in the ask.
- **Right:** only the listed controls/defects; reference is a style bound, not a product clone license.

### Debrief

Layout, copy, and brand are the ask. A control that fires on the wrong geometry is still wrong. A named reference does not unlock unlisted cousin chrome.
