# Animation recipes

- **Button press**: `transform: scale(0.97)` on `:active`, cascades naturally to children.
- **Popover/tooltip**: set `transform-origin` to the trigger point, not center — panels should
  emerge from their trigger, not materialize from thin air.
- **Scroll-reveal (marketing sections)**: fade + small translateY (8–18px), 300–600ms
  `ease-out`, triggered once via IntersectionObserver; stagger children 30–80ms; respect
  `prefers-reduced-motion` by skipping the transform (keep content visible immediately).
- **Stagger**: never delay long enough to block interaction; keep total stagger span short.
- **Hold-to-confirm progress**: `linear` easing for the fill — progress shouldn't ease.
- **Drag-to-dismiss**: use springs (not fixed duration) since gestures can reverse mid-motion;
  add pointer capture, multi-touch protection, boundary damping, friction over hard stops.
