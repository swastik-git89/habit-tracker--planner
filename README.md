# Habit Tracker

A motivational monthly habit planner for goals, routines, and everyday tasks. Habit Tracker pairs a near-black plum canvas, bright blush accents, translucent glass panels, editorial serif typography, and a subtle Three.js ambient scene.

## Preview

> Add product screenshots here after running the app.

| Dashboard | Habit and goal settings |
| --- | --- |
| `![Dashboard](docs/screenshots/dashboard.png)` | `![Settings](docs/screenshots/settings.png)` |

## Features

- Five lifestyle categories with seven starter rituals and editable weekly targets.
- Create, edit, complete, and delete tasks with category, priority, date, and time.
- Monthly intention settings and browser notification permission controls.
- A dashboard with live completion metrics, a two-week consistency chart, 30-day contribution grid, category breakdown, and upcoming task list.
- A talk-or-type daily check-in that recognizes mood, sleep hours, cycle phase, and completed habit names, then offers a gentler or more focused plan suggestion.
- A 12-minute movement timer, optional zodiac-inspired daily note, persistent seven-day reset challenge, and milestone medal shelf.
- Local persistence through `localStorage`; data stays on the current browser and device.
- Responsive layout, Framer Motion interactions, warm confetti and optional soft chimes on completion, and an ambient React Three Fiber scene.
- Accessible button labels, keyboard-friendly task entry, and empty states for first use.

## Stack

React, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Drei, Framer Motion, Recharts, and Lucide React.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── components/
│   ├── AmbientScene.tsx
│   ├── DailyCheckIn.tsx
│   ├── DailyExtras.tsx
│   ├── HabitDialog.tsx
│   └── TaskDialog.tsx
├── data/
│   └── seed.ts
├── hooks/
│   └── usePlanner.ts
├── utils/
│   └── storage.ts
├── App.tsx
├── main.tsx
├── styles.css
├── types.ts
└── vite-env.d.ts
```

## Notes

Browser notifications require explicit permission and are available only in supported secure contexts (localhost is supported). The app checks due tasks every minute and alerts when a deadline is within 15 minutes; the upcoming panel always shows scheduled work inside the app. The planner stores personal routines, daily notes, and optional cycle phase locally on the current device. Voice dictation uses the browser's speech recognition support when available; typing remains available in every browser.

## License

MIT. See [LICENSE](LICENSE).
