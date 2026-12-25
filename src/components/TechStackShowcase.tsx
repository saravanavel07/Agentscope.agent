import React from 'react';
import {
  Activity,
  Brain,
  Code2,
  Layers,
  Server,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react';

const technologies = [
  {
    name: 'TypeScript',
    category: 'Language',
    description: 'Typed application logic across the client and server.',
    icon: Code2,
    accent: 'text-blue-300',
  },
  {
    name: 'React 19',
    category: 'Frontend',
    description: 'Component-driven interface and interactive dashboards.',
    icon: Layers,
    accent: 'text-cyan-300',
  },
  {
    name: 'Vite',
    category: 'Build tool',
    description: 'Fast development server and production bundling.',
    icon: Zap,
    accent: 'text-violet-300',
  },
  {
    name: 'Tailwind CSS 4',
    category: 'Styling',
    description: 'Responsive utility styling with a custom visual theme.',
    icon: Wind,
    accent: 'text-sky-300',
  },
  {
    name: 'Node.js · Express',
    category: 'Backend',
    description: 'API routes for analysis, live steps, and trace exports.',
    icon: Server,
    accent: 'text-emerald-300',
  },
  {
    name: 'Google Gemini',
    category: 'AI',
    description: 'AI-assisted trace analysis and agent step generation.',
    icon: Brain,
    accent: 'text-fuchsia-300',
  },
  {
    name: 'Motion',
    category: 'Animation',
    description: 'Fluid transitions across interactive interface panels.',
    icon: Activity,
    accent: 'text-amber-300',
  },
  {
    name: 'Lucide React',
    category: 'Icons',
    description: 'Consistent vector iconography throughout the interface.',
    icon: Sparkles,
    accent: 'text-yellow-200',
  },
];

export const TechStackShowcase: React.FC = () => (
  <section
    id="tech-stack-showcase"
    className="relative isolate overflow-hidden border-b border-amber-500/20 bg-[#0b0c10] px-6 py-16 sm:py-20"
  >
    <div className="tech-stack-grid absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/5 blur-3xl" />

    <div className="mx-auto max-w-7xl space-y-10">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-950/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Built with purpose
        </div>
        <h2 className="font-cinzel text-3xl font-bold tracking-tight text-white sm:text-4xl">
          The technology behind the <span className="text-gold-gradient">swarm</span>
        </h2>
        <p className="font-playfair text-sm italic leading-relaxed text-slate-300 sm:text-base">
          A modern, type-safe stack for immersive visualization, responsive interfaces, and AI-powered analysis.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {technologies.map(({ name, category, description, icon: Icon, accent }, index) => (
          <article
            key={name}
            className="tech-stack-card group relative min-h-56 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-md"
            style={{ '--card-index': index } as React.CSSProperties}
          >
            <div className="tech-stack-card-glow pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl" aria-hidden="true" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between">
                <div className={`tech-stack-icon relative flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/15 to-slate-950/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_30px_rgba(245,158,11,0.12)] ${accent}`}>
                  <span className="absolute inset-1 rounded-xl border border-white/5" aria-hidden="true" />
                  <Icon className="relative h-9 w-9" strokeWidth={1.7} aria-hidden="true" />
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-amber-200/80">
                  {category}
                </span>
              </div>

              <div className="mt-auto pt-8">
                <h3 className="font-cinzel text-lg font-bold text-slate-100 transition-colors group-hover:text-amber-200">
                  {name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
