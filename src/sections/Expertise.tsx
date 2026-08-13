import SectionLabel from '@/components/SectionLabel';

const primary = ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Socket.IO', 'BullMQ', 'Docker', 'AWS'];
const secondary = ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'];

export default function Expertise() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="03" title="EXPERTISE" className="reveal" />
        <h2
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Backend-first expertise. <span className="text-gradient">Full-stack range.</span>
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div
            className="reveal rounded-2xl border border-ink-700 bg-ink-900/50 p-7 transition-colors hover:border-accent/30"
            data-reveal-delay="80"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
              Primary Expertise
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {primary.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            className="reveal rounded-2xl border border-ink-700 bg-ink-900/50 p-7 transition-colors hover:border-signal/30"
            data-reveal-delay="140"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal">
              Secondary Expertise
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {secondary.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-signal/30 bg-signal/10 px-3 py-1.5 font-mono text-xs text-signal"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
