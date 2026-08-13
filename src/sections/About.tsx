import SectionLabel from '@/components/SectionLabel';

const stats = [
  { value: '5', label: 'Years experience' },
  { value: '20+', label: 'Projects delivered' },
];

const tags = [
  { k: 'BACKEND', v: 'Real-time systems specialist' },
  { k: 'MULTI-PLATFORM', v: 'Integration expert' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="01" title="PROFILE" className="reveal" />

        <h2 className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl" data-reveal-delay="80">
          About <span className="text-gradient">Me</span>
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <p className="reveal md:col-span-2 text-base leading-relaxed text-ink-200 sm:text-lg" data-reveal-delay="120">
            I'm a Node.js Backend Developer and MERN Stack Developer with 5 years of experience building
            scalable backend systems, real-time applications, and enterprise-grade software solutions.
            My primary expertise lies in Node.js, Express.js, MongoDB, PostgreSQL, Redis, Socket.IO,
            BullMQ, Docker, and AWS. I focus on designing secure, scalable, and high-performance systems
            capable of handling real-world business requirements. In addition to backend development, I
            have experience building modern frontend applications with React.js, allowing me to deliver
            complete end-to-end web solutions when needed. Throughout my career, I have worked on Omni
            Chat Platforms, Call Center Solutions, Web Dialers, Employee Management Systems, and Workflow
            Automation Platforms — with a strong focus on scalability, performance optimization, and
            real-time communication systems.
          </p>

          <div className="reveal space-y-4" data-reveal-delay="200">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-ink-700 bg-ink-900/60 p-5 transition-colors hover:border-accent/30"
              >
                <div className="font-mono text-4xl font-semibold text-accent">{s.value}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-10 grid gap-4 sm:grid-cols-2" data-reveal-delay="120">
          {tags.map((t) => (
            <div
              key={t.k}
              className="flex items-center gap-4 rounded-xl border border-ink-700 bg-ink-900/40 p-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{t.k}</span>
              <span className="h-px flex-1 bg-ink-600" />
              <span className="text-sm text-ink-100">{t.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
