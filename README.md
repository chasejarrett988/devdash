# DevDash

Look, it's a Vite + React starter. That's it. That's the tweet.

## What This Currently Does

Honestly? Not much. And that's kind of the point.

- **Runs a dev server** - `npm run dev` spins up Vite's blazing-fast HMR at localhost:5173
- **Builds for production** - `npm run build` outputs optimized bundles to `/dist`
- **Shows you a counter button** - Because every React starter needs a button that counts. It's tradition.
- **Has a live WebUSB demo** - Connect USB devices directly from your browser. No drivers, no backend. Pure web platform magic.
- **Has dark mode support** - Your eyes will thank you at 2am
- **Doesn't fight you** - Clean slate, zero opinions, no unnecessary abstractions

It's React 18 + Vite 6. Node 18+. Modern ESM. That's the stack.

### Try the WebUSB Demo

Run `npm run dev` and click the "Connect USB Device" button. Works with:
- Arduino boards
- USB serial adapters (FTDI, CH340, etc.)
- 3D printers
- CNC machines
- Pretty much any USB device you have laying around

**Note:** WebUSB only works in Chrome, Edge, and Opera. Firefox and Safari decided to sit this one out.

## What This Doesn't Do

Let's be real about what's NOT here (yet):

- **No routing** - No React Router, no pages, no navigation. Add it yourself if you need it.
- **No state management** - No Redux, no Zustand, no Context hellscape. You get `useState` and that's your problem.
- **No API layer** - No fetch wrappers, no Axios, no GraphQL client. Bring your own HTTP.
- **No authentication** - No login, no tokens, no OAuth flows. You're on your own, friend.
- **No database** - This is frontend only. Your backend is your responsibility.
- **No UI library** - No MUI, no Chakra, no component library at all. Just raw CSS and your imagination.
- **No testing setup** - Well, Vitest is in package.json, but there are exactly zero tests written. Oops.
- **No deployment config** - No Vercel settings, no Netlify redirects, no Docker. Ship it however you want.

## What You Can Add To Make It Actually Useful

Here's the fun part - this is your canvas. Some ideas:

**Want a real app? Add:**
- React Router for multi-page apps
- TanStack Query (React Query) for data fetching
- Zustand or Jotai for state (please don't add Redux, I'm begging you)
- Tailwind CSS or your favorite CSS framework
- Shadcn/ui or Radix for accessible components

**Need backend stuff? Bolt on:**
- Firebase for quick auth + database
- Supabase for postgres + auth + realtime
- Clerk for auth that doesn't make you cry
- tRPC if you're doing fullstack TypeScript

**Going professional? Consider:**
- TypeScript (rename files to .tsx, update vite config)
- ESLint config that actually works
- Prettier for formatting
- Husky for git hooks
- Actual tests (you rebel)

## What You Can Build With This

**As-is, this is perfect for:**
- MVPs and prototypes
- Coding challenges and interviews
- Learning React without framework bloat
- Weekend side projects
- "Let me just test this idea real quick" projects
- Hackathons where you need to move fast

**Or use it as a base for:**
- Admin dashboards
- Internal tools
- Data visualization apps
- Portfolio sites (if you're into React for that)
- Chrome extensions (needs some tweaking)
- Electron apps (also needs tweaking, but it'll work)

## Quick Start

```bash
# Install stuff
npm install

# Run it
npm run dev
```

Now go to `http://localhost:5173` and see that beautiful counter button.

## Available Commands

```bash
npm run dev      # Start dev server with HMR
npm run build    # Build for production
npm run preview  # Preview production build locally
npm run lint     # Run ESLint (spoiler: it's not configured yet)
npm test         # Run Vitest (spoiler: no tests exist)
```

## Project Structure

```
devdash/
├── src/
│   ├── App.jsx       # Your main component
│   ├── App.css       # Styles for App
│   ├── main.jsx      # React entry point
│   └── index.css     # Global styles
├── public/           # Static files (put your images here)
├── index.html        # HTML template
├── vite.config.js    # Vite config (already done)
└── package.json      # Dependencies and scripts
```

## Contributing

It's a starter template. Fork it, clone it, delete this README, make it your own. That's literally the whole point.

## License

Apache-2.0 - Do whatever you want with it. Build something cool (or don't, I'm not your mom).
