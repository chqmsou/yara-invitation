# For Yara ❤️ — Interactive Invitation

A premium, step-by-step interactive dating invitation built with Next.js 15,
TypeScript, Tailwind CSS, and Framer Motion. Each question lives on its own
full-screen scene with elegant transitions, a "heartbeat" progress thread,
floating heart particles, and a confetti + heart-burst finale.

## Getting started

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        Root layout — loads fonts (Cormorant Garamond + Poppins)
  page.tsx           The full interactive flow (all 7 screens + state)
  globals.css        Base styles, glass-card + shimmer utilities
components/
  StepContainer.tsx  Per-screen enter/exit page transition wrapper
  QuestionCard.tsx   The glass "invitation card" — title/subtitle/content
  AnimatedButton.tsx Reusable button (primary / outline / option / ghost)
  ProgressBar.tsx    Signature heartbeat-style progress thread
  FloatingHearts.tsx Ambient floating heart particles (background)
  DodgeButton.tsx    The playful "NO" button that runs away
  HeartBurst.tsx      Full-screen heart celebration after "YES"
  ConfettiHearts.tsx Heart-shaped confetti for the final screen
lib/
  types.ts           Shared TypeScript types for the flow's answers
```

## Customizing

- **Name / copy**: edit the strings directly in `app/page.tsx`.
- **Colors**: the whole palette (rose, orchid, gold, midnight/plum) lives in
  `tailwind.config.ts` under `theme.extend.colors` — change the hex values
  there and every screen updates.
- **Options**: the option lists (`WHEN_OPTIONS`, `WHERE_OPTIONS`,
  `FOOD_OPTIONS`, `VIBE_OPTIONS`) are plain arrays at the top of
  `app/page.tsx` — add, remove, or relabel freely.
- **Particle count**: `<FloatingHearts count={22} />` in `app/page.tsx`.

## Notes

- Fully responsive, mobile-first — the primary target is a phone screen.
- Respects `prefers-reduced-motion`.
- No backend / database — all state is in-memory for the session. If you
  want to save answers somewhere (e.g. to email yourself the result), the
  final screen in `app/page.tsx` is the place to hook that up.
