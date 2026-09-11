# Animation standards (exact values — cite these, don't approximate)

## Easing (decision order)
- Entering/exiting → `ease-out` (never `ease-in` on UI — it delays the moment users watch most)
- Moving/morphing on screen → `ease-in-out`
- Hover/color change → `ease`
- Constant motion (marquee, progress) → `linear`

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

## Duration
| Element | Duration |
|---|---|
| Button press feedback | 100–160ms |
| Tooltips/small popovers | 125–200ms |
| Dropdowns/selects | 150–250ms |
| Modals/drawers | 200–500ms |
| Marketing/explanatory (scroll-reveal etc.) | can be longer |

## Physicality
- Never `scale(0)` — use `scale(0.9–0.97)` + `opacity: 0`.
- Popovers scale from the trigger (`transform-origin`), not the center. Modals are exempt —
  centered, `transform-origin: center`.
- Button press: `transform: scale(0.97)` on `:active`, 160ms `ease-out`.

## Interruptibility
- CSS **transitions** are interruptible/retargetable — prefer for anything triggered
  repeatedly. **Keyframes restart from zero** — fine for one-shot predetermined motion.

## Stagger
30–80ms between items; never block interaction while it plays.

## Accessibility (mandatory every time)
```css
@media (prefers-reduced-motion: reduce) {
  .element { animation: fade 0.2s ease; } /* keep opacity/color, drop transform-based motion */
}
@media (hover: hover) and (pointer: fine) {
  .element:hover { transform: scale(1.05); }
}
```
Reduced motion = fewer/gentler animations, not zero.

## Cohesion
Match motion to the thing's personality — playful can bounce slightly (bounce 0.1–0.3 max,
reserved for drag/playful interactions); a professional/portfolio site should read crisp,
confident, and fast, not bouncy or springy by default.
