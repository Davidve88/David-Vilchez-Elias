# Emil Kowalski animation skill (installed from github.com/emilkowalski/skills)

Design-engineering philosophy for interface motion: restraint and purpose over visual flourish.

## Core rules
1. **Gate by frequency.** 100+ times/day (keyboard shortcuts) → no animation, ever. Tens of
   times/day (hover, list nav) → remove or drastically reduce. Occasional (modals, drawers,
   toasts) → standard animation. Rare/first-time (onboarding, celebrations) → delight is fine.
2. **Name the purpose before coding**: feedback, spatial clarity, state legibility, content
   continuity, explanation, or delight. Aesthetic appeal alone doesn't justify animating
   something seen often.
3. **Cheapest tool first**: CSS transitions for state changes → `@starting-style` for mount →
   CSS `@keyframes` for predetermined motion → WAAPI for programmatic control → a motion
   library only for springs/gestures.
4. **Animate only `transform` and `opacity`** — they skip layout/paint and run on the GPU.
5. **Never `scale(0)`** — start from `0.95` + `opacity: 0`. Never `transition: all`.
6. Keep UI animation **under 300ms**; ship a `prefers-reduced-motion` variant and gate hover
   effects behind `(hover: hover) and (pointer: fine)` every time.

See `STANDARDS.md` for exact easing curves/durations and `RECIPES.md` for concrete patterns
(button press, popovers, accordions, stagger, drag-to-dismiss).
