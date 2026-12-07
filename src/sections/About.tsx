
import SectionLabel from '@/components/SectionLabel';

const stats = [
  { value: '5', label: 'Years Experience' },
  { value: '20+', label: 'Projects Delivered' },
];

const tags = [
  { k: 'BACKEND', v: 'Scalable Backend Systems' },
  { k: 'FULL-STACK', v: 'End-to-End Application Development' },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="01" title="PROFILE" className="reveal" />

        <h2
          id="about-heading"
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          About <span className="text-gradient">Me</span>
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div
            className="reveal md:col-span-2"
            data-reveal-delay="120"
          >
            <p className="text-base leading-relaxed text-ink-200 sm:text-lg">
              I'm Pradip Sasakiya, a Backend Developer with
              5 years of professional experience building
              scalable web applications, backend APIs,
              real-time communication platforms, and
              enterprise software solutions.
            </p>

            <p className="mt-5 text-base leading-relaxed text-ink-200 sm:text-lg">
              My core expertise includes Node.js, JavaScript,
              TypeScript, Express.js, REST API development,
              database design, authentication, and backend
              architecture. I work with PostgreSQL, MySQL,
              MongoDB, Prisma, Redis, and background job
              processing using BullMQ.
            </p>

            <p className="mt-5 text-base leading-relaxed text-ink-200 sm:text-lg">
              I also have experience with React.js, Socket.IO,
              Docker, AWS, and third-party API integrations.
              My focus is on developing secure, maintainable,
              high-performance applications that solve
              real-world business problems.
            </p>

            <p className="mt-5 text-base leading-relaxed text-ink-200 sm:text-lg">
              Throughout my professional journey, I have
              contributed to projects involving omnichannel
              communication platforms, call center solutions,
              web dialers, booking systems, payment integrations,
              and workflow automation platforms.
            </p>

            <p className="mt-5 text-base leading-relaxed text-ink-200 sm:text-lg">
              I enjoy solving complex engineering challenges,
              improving application performance, designing
              reliable backend systems, and continuously
              learning technologies that help build scalable
              software products.
            </p>
          </div>

          <div
            className="reveal space-y-4"
            data-reveal-delay="200"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-ink-700 bg-ink-900/60 p-5 transition-colors hover:border-accent/30"
              >
                <div className="font-mono text-4xl font-semibold text-accent">
                  {s.value}
                </div>

                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="reveal mt-10 grid gap-4 sm:grid-cols-2"
          data-reveal-delay="120"
        >
          {tags.map((t) => (
            <div
              key={t.k}
              className="flex items-center gap-4 rounded-xl border border-ink-700 bg-ink-900/40 p-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                {t.k}
              </span>

              <span className="h-px flex-1 bg-ink-600" />

              <span className="text-sm text-ink-100">
                {t.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
