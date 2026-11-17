# UI polish notes (`improved_UI`)

Design direction for this batch (Modus 2.0, glass-on-map pattern unchanged):

1. **Shared map inset** — `--per-map-inset` / `--per-float-radius` align Plan, Execute, Review floats and map hints.
2. **Shell hierarchy** — Header blur + hairline shadow; main tabs get hover/active wash; header actions breathe (`0.65rem` gap).
3. **Glass panel rhythm** — Plan side uses hairline section dividers; toolbar intros cap width; filter labels match Modus uppercase micro-labels.
4. **Tables** — Sticky table headers in drawers; row hover on glass; dashed **empty states** for loading / no-data.
5. **Micro** — Map click hints use solid glass; stops heading is a real class (no inline styles).

## Preview

```bash
git checkout improved_UI
npm start
# http://127.0.0.1:3000  — Plan · Execute · Review
```

Toggle light/dark via OS `prefers-color-scheme` or DevTools rendering.

## Not in this batch (ideas)

- Collapsible Review filter row on narrow widths
- Plan drawer trip count badge in header
- Execute side panel section accordions
- Motion-reduced preference for tab transitions
- Assets tab glass treatment (still full-page panel)