<div align="center">
  <img src="./assets/agentscope-readme-banner.svg" alt="AgentScope live animated banner" width="100%" />

  # AgentScope

  **A live multi-agent reliability lab for 3D topology, trace analysis, and human-governed AI workflows.**

  [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
  [![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
</div>

---

## What is AgentScope?

AgentScope is a browser-based observability and debugging playground for multi-agent systems. It combines a spatial agent graph, synchronized ReAct trace stream, reliability metrics, human oversight, prompt patching, and Gemini-powered analysis in one interface.

Use it to:

- Explore realistic delegation scenarios.
- Inspect agent state, tool calls, errors, and communication edges.
- Follow thought, action, and observation events on a timeline.
- Investigate prompt precision gaps and swarm reliability.
- Pause tool calls for human approval.
- Apply generated prompt patches to a simulated agent.
- Export trace data in an OpenTelemetry-inspired JSON format.

## Live interface animations

The application includes continuous visual motion:

- **3D technology showcase** — large illuminated technology icons sit inside floating, perspective-tilted cards, with a reduced-motion mode for accessibility.
- **3D spatial swarm orbit** — nodes, edges, depth scaling, orbit rings, and packet particles animate on an HTML5 canvas.
- **Automatic camera rotation** — the topology can orbit continuously, with drag, pan, zoom, and reset controls.
- **Communication packet flow** — moving gold and red particles travel across active agent links.
- **Agent status effects** — active nodes pulse, errored nodes expand, and selected nodes receive animated highlights.
- **Star and grid ambience** — a shimmering spatial field and moving background grid provide spatial context.
- **Live metric motion** — autonomy, delegation, and reliability indicators update with simulation steps.
- **Terminal stream** — trace events animate into a synchronized CLI-style event pane.
- **Drawer and panel transitions** — debugger, oversight, timeline, and inspector surfaces use motion transitions.
- **Sovereign branding** — the sword emblem, gold glints, and ambient light orbs remain in continuous motion.

> GitHub sanitizes JavaScript and interactive CSS in README files. The repository-hosted banner uses SVG animations; the complete live 3D and interface animation system runs inside the application.

## Interactive topology

The 3D topology supports three adaptive performance modes:

| Mode | Purpose | Behavior |
| --- | --- | --- |
| 3D Spatial Orbit | Detailed investigation | Rotating 3D projection, particle links, depth scaling, and camera controls |
| 2D Directed Force | Medium-density swarms | Stable force-style layout when measured FPS drops |
| Dense Matrix Grid | Large swarms | High-density grid for configurations above 15 nodes |

The visualization automatically lowers complexity when FPS falls below the 3D threshold, and switches to a matrix layout for very large swarms.

### Canvas controls

- **Drag** — rotate the spatial view.
- **Shift + drag** — pan the camera.
- **Scroll** — zoom in or out.
- **Auto Orbit** — enable or disable continuous automatic camera motion.
- **Zoom controls** — set a precise camera scale.
- **Reset** — restore the default camera position.
- **Node selection** — open the agent quick inspector and select swarm members.

## Core features

| Feature | Details |
| --- | --- |
| Animated tech stack | Large icon cards with 3D perspective motion for the core application technologies |
| Swarm topology | 3D, 2D, and dense-grid views with agent roles, statuses, and communication edges |
| Scenario presets | Ready-made research, deployment, trading, support, and custom test scenarios |
| Custom swarm builder | Add agents and configure topology behavior for experimentation |
| Trace timeline | Step backward and forward, set playback speed, reset, and run live simulation |
| Synchronized CLI stream | Follow synchronized thoughts, tool actions, observations, warnings, and failures |
| Meta-debugger | Send scenario context and trace events to Gemini for structured analysis |
| Human oversight | Review and approve or reject sensitive tool-call intercepts |
| Reliability dashboard | Track autonomy, prompt precision, consensus, MTBF, and fallback triggers |
| Prompt patches | Apply debugger recommendations directly to the simulated agent state |
| Trace export | Download JSON telemetry from the Express backend |

## Tech stack

| Area | Technology |
| --- | --- |
| Language | TypeScript |
| Frontend | React 19, React DOM |
| Rendering | HTML5 Canvas, React state, CSS 3D animation, Motion |
| Styling | Tailwind CSS 4, custom gold/obsidian theme |
| Icons | Lucide React |
| Build | Vite 6, esbuild |
| Backend | Node.js, Express 4 |
| AI | Google Gemini through `@google/genai` |
| Fonts | Cinzel, Playfair Display, Plus Jakarta Sans, JetBrains Mono |

## Getting started

### Requirements

- Node.js 18 or later
- npm 9 or later
- A Google Gemini API key for AI analysis and live generated agent steps

### Installation

```bash
git clone https://github.com/saravanavel07/Agentscope.agent.git
cd Agentscope.agent
npm install
```

Create `.env` in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the development environment:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The server runs Vite middleware and the Express API on the same port.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express/Vite development server |
| `npm run build` | Build the frontend and bundle `dist/server.cjs` |
| `npm run start` | Run the production bundle |
| `npm run preview` | Preview the Vite production frontend |
| `npm run lint` | Type-check the project without emitting files |
| `npm run clean` | Remove generated build output |

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Backend health check |
| `POST` | `/api/debugger/analyze` | Analyze a scenario and trace with Gemini |
| `POST` | `/api/agent/run-step` | Generate a live simulated agent turn |
| `POST` | `/api/telemetry/export` | Return a JSON trace export |

Example health check:

```bash
curl http://localhost:3000/api/health
```

Set `GEMINI_API_KEY` in the server environment before using Gemini-backed routes. Keep API keys out of source control and never commit `.env` files.

## Data flow

```text
Preset / Custom Swarm
        |
        v
Agent and Edge State --> Spatial Canvas --> 3D / 2D / Grid View
        |
        v
Trace Timeline -------> Synchronized CLI Stream
        |
        +--> Human Oversight Intercepts
        |
        +--> Gemini Meta-Debugger
                    |
                    v
            Prompt Patch + Trace Update
                    |
                    v
          Reliability Metric Update
```

## Project layout

```text
.
├── assets/
│   └── agentscope-readme-banner.svg
├── src/
│   ├── components/
│   │   ├── HeroBanner.tsx
│   │   ├── FeaturesShowcase.tsx
│   │   ├── TechStackShowcase.tsx
│   │   ├── VisualizationCanvas.tsx
│   │   ├── SynchronizedCLILogStream.tsx
│   │   ├── TimelineController.tsx
│   │   ├── MetaAgentDebuggerPanel.tsx
│   │   └── HumanOversightControlPanel.tsx
│   ├── data/
│   │   └── presets.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── server.ts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Running a live demonstration

1. Start AgentScope with `npm run dev`.
2. Open the playground and select a scenario from the navbar.
3. Press the hero **Launch Interactive 3D Playground** button.
4. Enable auto orbit or drag to inspect the topology.
5. Start playback from the timeline controls.
6. Follow matching events in the CLI stream.
7. Select an agent to inspect status, tokens, tools, and errors.
8. Open the meta-debugger to analyze the current trace.
9. Approve, reject, or review a human oversight request.
10. Apply a prompt patch and export the resulting trace.

## Production build

```bash
npm run build
npm run start
```

The production server serves the bundled application and API from `dist/server.cjs`.

When deploying, provide `GEMINI_API_KEY` as a server-side environment variable. The browser client should not receive or store the key.

## Contributing

Contributions are welcome. Before submitting a change:

1. Keep canvas and UI updates responsive.
2. Preserve keyboard and pointer usability.
3. Avoid sending credentials from browser code.
4. Run `npm run lint`.
5. Run `npm run build`.
6. Add focused tests or verification notes for behavioral changes.

Open an issue for bugs or feature proposals, or submit a pull request with a concise implementation summary.

---

<div align="center">
  <sub>AgentScope — sovereign visibility for reliable multi-agent systems.</sub>
</div>
