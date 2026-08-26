## Summary

Adds animated statistics to the homepage hero for students, courses, and instructors.

## Changes

- Counts each stat from zero when it enters the viewport.
- Uses a two-second `requestAnimationFrame` animation.
- Respects `prefers-reduced-motion` and shows the final value immediately.
- Runs once per page load and keeps the existing mobile layout.

## Validation

- TypeScript diagnostics pass.
- Unit and production build checks require `npm install` in the local environment.

Closes #138