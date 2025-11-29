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

## Real Real Talk: What's Actually In This Repo

Okay, plot twist. Remember how I said this is just a Vite + React starter? That's... partially true.

This repo was forked from **OpenSTF** (Smartphone Test Farm), and all that infrastructure is **still here**. The React app you see is just the new frontend living on top of a full-blown Android device farm backend. Let me break down what's actually hiding in the `lib/` and `res/` directories:

### The Device Farm That Still Exists

Buried in this codebase is a complete **remote Android device control system**. Not a toy, not a demo - the real deal:

**Device Control Capabilities:**
- **Real-time screen streaming** - See device screens in your browser (uses minicap)
- **Remote touch/gesture control** - Click and swipe from anywhere (uses minitouch)
- **Shell access** - Run adb shell commands remotely
- **APK installation** - Drag & drop apps to install
- **Logcat viewer** - Live device logs in real-time
- **File system browser** - Browse and manage device files
- **Port forwarding** - Reverse port forwarding to devices
- **Screenshot capture** - Grab screenshots programmatically
- **VNC support** - Alternative remote control method
- **Clipboard sync** - Share clipboard between browser and device
- **Account management** - Add/remove Google accounts remotely
- **Device settings** - Control WiFi, ringer, SD card access
- **Reboot** - Remote device restart

**Backend Architecture:**
- Microservices communicating via **ZeroMQ** and **Protocol Buffers**
- **REST API** server (`/api/v1/*` endpoints)
- **WebSocket** server for real-time events
- **RethinkDB** for data storage
- **Multi-device support** - Manage dozens or hundreds of devices
- **Authentication** - Supports mock, LDAP, OAuth2, SAML2, OpenID
- **Group/booking system** - Reserve devices for specific users/teams

**What's Required to Actually Run It:**
- RethinkDB database (you'll need to set this up)
- ADB (Android Debug Bridge) installed
- ZeroMQ libraries
- Protocol Buffers
- GraphicsMagick (for image processing)
- Physical Android devices connected via USB
- A bit of patience and the deployment docs

**The Original UI:**
There's still a complete **Angular 1.x web interface** in `/res/app` that talks to all this backend stuff. It's old, but it works.

### What the New React App Does (And Doesn't Do)

The modern Vite + React app I built (`/src`):
- ✅ Runs independently as a clean starter
- ✅ Has that cool WebUSB demo
- ❌ **Doesn't talk to the STF backend at all (yet)**
- ❌ Can't control devices (yet)
- ❌ Doesn't connect to the API (yet)

**They're two separate worlds right now.** Think of it like buying a house with a massive workshop in the basement that you haven't explored yet.

### So What Can You Actually Do With This?

**Path 1: Ignore the device farm entirely**
- Delete `lib/`, `res/`, `bin/` if you want
- Use this as a pure React starter
- Pretend the backend never existed
- Live your best minimal life

**Path 2: Embrace the device farm**
- Set up RethinkDB and the dependencies
- Run `node bin/stf local` to start the backend
- Access the old Angular UI at `http://localhost:7100`
- Control your Android devices like it's 2016
- Marvel at the fact this actually works

**Path 3: Build the bridge (the interesting one)**
- Connect the new React app to the STF API
- Build a modern UI for device control
- Replace Angular with React components that actually make sense
- Create the device farm dashboard you actually want to use
- Make something genuinely useful

### The Elephant in the Room

The STF backend is **not trivial to set up**. You'll need:
- A server (or local machine) running RethinkDB
- USB hubs and actual Android devices
- Network configuration for distributed setups
- Time to read the deployment docs in `/doc`
- Probably some Docker knowledge
- A reason to actually need remote device control

Is it worth it? Depends. If you need to:
- Test apps on multiple real devices
- Share devices across a team
- Debug issues remotely
- Run automated tests on physical hardware
- Build a device lab for QA

Then yeah, this is basically a goldmine you just inherited.

If you just wanted a React starter? Congrats, you got way more than you bargained for.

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

**The New React Frontend:**
```
devdash/
├── src/              # Modern React app (what you see)
│   ├── App.jsx       # Main component
│   ├── App.css       # Styles
│   ├── UsbDemo.jsx   # WebUSB demo component
│   ├── main.jsx      # React entry point
│   └── index.css     # Global styles
├── public/           # Static files
├── index.html        # HTML template
├── vite.config.js    # Vite configuration
└── package.json      # Modern dependencies
```

**The Device Farm Backend (inherited from OpenSTF):**
```
devdash/
├── bin/              # Executables
│   └── stf           # Main CLI entry point
├── lib/              # Backend Node.js code
│   ├── cli/          # CLI commands (local, provider, api, etc.)
│   ├── units/        # Microservices
│   │   ├── device/   # Device control plugins
│   │   ├── provider/ # Device provider service
│   │   ├── api/      # REST API server
│   │   ├── app/      # Web app server
│   │   ├── auth/     # Authentication
│   │   └── ...       # 10+ other services
│   ├── db/           # Database migrations and models
│   └── util/         # Shared utilities
├── res/              # Original Angular 1.x frontend
│   ├── app/          # Angular components and controllers
│   ├── auth/         # Auth UI
│   └── common/       # Shared frontend resources
└── doc/              # Deployment and API documentation
```

## Contributing

It's a starter template. Fork it, clone it, delete this README, make it your own. That's literally the whole point.

## License

Apache-2.0 - Do whatever you want with it. Build something cool (or don't, I'm not your mom).
