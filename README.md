<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/swords.svg" alt="AgentScope original crossed-swords logo" width="128" height="128" />

  # AgentScope — Classical Viewer

  **A live multi-agent AI playground for exploring agent workflows, visualizing traces, and investigating reliability issues.**

  <br />

  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />&nbsp;
  <img alt="React 19" src="https://img.shields.io/badge/React_19-149ECA?style=for-the-badge&logo=react&logoColor=white" />&nbsp;
  <img alt="Vite 6" src="https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white" />&nbsp;
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <br />
  <img alt="Express 4" src="https://img.shields.io/badge/Express_4-000000?style=for-the-badge&logo=express&logoColor=white" />&nbsp;
  <img alt="Google Gemini" src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" />

  <br /><br />
  <sub>The original crossed-swords emblem, paired with large technology badges.</sub>
</div>

---

## About

AgentScope is a browser-based playground for multi-agent systems. Explore preset scenarios or build a custom swarm, follow agent activity in a synchronized trace view, and use Gemini-powered analysis to investigate reliability issues.

The app features a motion-gradient and animated grid background, glowing gold accents, and an animated crossed-swords emblem. Live simulations can generate agent turns through the server's Gemini-backed API.

## Features

- **Agent topology visualization** with 3D, 2D, and dense-grid performance modes.
- **Scenario presets and custom swarm builder** for exploring agent configurations.
- **Trace timeline and synchronized log stream** with playback controls.
- **Gemini-powered meta-debugger** for analyzing traces and suggesting prompt improvements.
- **Human-oversight controls** for reviewing simulated tool-call intercepts.
- **Delegation and reliability dashboard** with workflow metrics.
- **JSON trace export** in an OpenTelemetry-inspired structure.
- **Animated interface details**, including the moving grid, gradient background, and logo glint.

> **README animation note:** GitHub sanitizes scripts and interactive CSS in README files, so particle effects and live interface animations cannot run directly in the README. The animations are part of the running app. To show an animation here, add an animated GIF or video preview to the repository and embed it as an image.

## Tech stack

<div align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />&nbsp;
  <img alt="React 19" src="https://img.shields.io/badge/React_19-149ECA?style=for-the-badge&logo=react&logoColor=white" />&nbsp;
  <img alt="React DOM" src="https://img.shields.io/badge/React_DOM-149ECA?style=for-the-badge&logo=react&logoColor=white" />
  <br />
  <img alt="Vite 6" src="https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white" />&nbsp;
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />&nbsp;
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <br />
  <img alt="Express 4" src="https://img.shields.io/badge/Express_4-000000?style=for-the-badge&logo=express&logoColor=white" />&nbsp;
  <img alt="Google Gemini" src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" />
</div>

| Area | Technologies |
| --- | --- |
| Language | TypeScript |
| Frontend | React 19, React DOM |
| Build and development | Vite 6, `tsx`, esbuild |
| Styling | Tailwind CSS 4, custom CSS animations |
| Icons and motion | Lucide React, Motion |
| Backend | Node.js, Express 4 |
| AI | Google Gemini through `@google/genai` |

## Getting started

### Requirements

- Node.js 18 or later
- npm
- A Google Gemini API key for AI-powered analysis and live agent turns

### Install and run

```bash
git clone https://github.com/saravanavel07/Agentscope.agent.git
cd Agentscope.agent
npm install
```

Create a `.env` file in the project root and add your API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

The Express/Vite development server listens on port `3000`. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run the Express server with Vite development middleware. |
| `npm run build` | Build the frontend and bundle the server. |
| `npm run start` | Start the production server from `dist/server.cjs`. |
| `npm run preview` | Preview the Vite production build. |
| `npm run lint` | Run the TypeScript compiler without emitting files. |
| `npm run clean` | Remove generated build output. |

## API overview

The Express server provides:

- `GET /api/health` — backend health check.
- `POST /api/debugger/analyze` — analyze a scenario and its trace with Gemini.
- `POST /api/agent/run-step` — generate a simulated agent turn with Gemini.
- `POST /api/telemetry/export` — download a JSON trace export.

Set `GEMINI_API_KEY` in the server environment before using the Gemini-backed routes. Keep the key private; do not commit `.env` files or API credentials.

## Project layout

```text
.
├── src/
│   ├── components/       # UI, visualization, dashboards, and controls
│   ├── data/             # Preset scenarios
│   ├── App.tsx           # Application views and simulation state
│   ├── index.css         # Theme and animated background styles
│   └── main.tsx          # React entry point
├── index.html
├── server.ts             # Express API and Vite integration
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Contributing

Contributions and suggestions are welcome. Open an issue to report a problem or propose an improvement, or submit a pull request with a concise description of the change.

---

<div align="center">
  <sub>Built for clearer visibility into multi-agent workflows.</sub>
</div>
