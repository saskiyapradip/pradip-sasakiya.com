import SectionLabel from '@/components/SectionLabel';
import {
  Network,
  Webhook,
  Radio,
  Database,
  Layers,
  ShieldCheck,
  Boxes,
  Gauge,
  Cloud,
  Plug,
} from 'lucide-react';

const items = [
  { icon: Network, label: 'Microservices Architecture' },
  { icon: Webhook, label: 'REST APIs & Integration' },
  { icon: Radio, label: 'WebSocket & Real-Time Systems' },
  { icon: Layers, label: 'Redis Caching & BullMQ Queues' },
  { icon: Database, label: 'Database Optimization' },
  { icon: Gauge, label: 'System Design & Performance' },
  { icon: ShieldCheck, label: 'Authentication & Security' },
  { icon: Boxes, label: 'Docker & Cloud Deployment' },
  { icon: Gauge, label: 'Performance Optimization' },
  { icon: Cloud, label: 'Cloud & Third-Party Integrations' },
];

export default function Architecture() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-signal/5 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="05" title="ARCHITECTURE" className="reveal" />
        <h2
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Engineering Systems That <span className="text-gradient">Scale</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <div
                key={it.label}
                className="reveal group flex items-center gap-4 rounded-xl border border-ink-700 bg-ink-900/50 p-5 transition-all duration-400 hover:-translate-y-1 hover:border-accent/40"
                data-reveal-delay={String((i % 3) * 80)}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-ink-200 transition-colors group-hover:border-accent/40 group-hover:text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-ink-100">{it.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
