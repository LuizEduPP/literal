# UI and layout

## What goes wrong

Layouts get worse. Useless helper text, onboarding hints, random labels under controls, charts where tables were asked, a foreign color skin where the app already has a brand color, mobile CSS leaking to desktop.

## Rules

1. Do not worsen clarity/hierarchy for "polish".
2. Product copy: professional, impersonal; error form suitable to the project's language rules.
3. No onboarding hints unless asked.
4. No useless metadata chrome unless asked.
5. Match existing app visual language; do not invent a second aesthetic.
6. Mobile-real ≠ desktop-with-media-queries only; desktop must not inherit a phone layout.
7. Prefer components that already exist over free-text reinvention.
8. **Reference ≠ product clone.** Naming a reference app or "looks like X" licenses only the defects or controls they listed for this turn — not every panel, overview, scrollbar, collapse rule, or default from that product.

## When they hate the layout

Do not argue. Compare to the reference **they** named (in-repo or attached). Fix the concrete defects they listed — not a random redesign. Stay inside the workspace unless they explicitly ordered external research.

## Failure story (study)

Users say it is unreadable or still looks like a phone on desktop. Agents respond with more chrome: hints, counts, extra toggles, foreign skins, graphs where tables were ordered. Or they hear "like that app" and ship the whole reference chrome that was never listed.

UI debt is not fixed by decoration. It is fixed by hierarchy, alignment with the existing language, and deleting noise.

## Ordered visual changes

1. List the concrete defects they named.
2. Diff only those.
3. If they named a reference, match that reference **for the listed items only** this turn — do not expand into unlisted cousin chrome from the reference product.
4. Desktop and mobile are both first-class when both were ordered.
5. Geometry words matter (axis, title orientation) — “a toggle exists” is not proof.
6. Surface tokens named in the ask beat a prior “looks fine” sentence.
7. **Composition > feature salad.** Shipping extra chrome while density/hierarchy stay wrong is not “layout done” (pair with G21 capture of the composition they asked for).
8. **Do not flip the same chrome** (control placement, icon pack, view mode) across turns without a new locked ask (G13).

## Related drills

[drills/ui.md](../drills/ui.md)
