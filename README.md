# Redifin

A landing page for a competitive shooter: four modes, a ranked board you can filter by region, and a queue button that reacts.

**Live:** https://abdo-alhadad.github.io/redifin/

## What it does
- Pick a mode and the hero card switches to it: tagline, blurb, queue count, its own accent colour
- Leaderboard filtered by region, with points and win rate
- "Play now" puts the button into a finding-a-match state, then resets
- All modes, players and figures are sample data in `src/content.js`; nothing is fetched

## Tech
- React 18 + Vite
- Plain CSS with custom properties, per-mode accent passed as a CSS variable
