
import SectionLabel from '@/components/SectionLabel';

const primary = [
  {
    name: 'Node.js',
    description: 'Server-side application development and scalable backend services.',
  },
  {
    name: 'Express.js',
    description: 'REST APIs, middleware, authentication and backend architecture.',
  },
  {
    name: 'PostgreSQL',
    description: 'Relational database design, SQL queries and transaction management.',
  },
  {
    name: 'Prisma',
    description: 'Type-safe database access and schema-driven data modeling.',
  },
  {
    name: 'MongoDB',
    description: 'Document database design and data management using Mongoose.',
  },
  {
    name: 'Redis',
    description: 'Caching, session management and performance optimization.',
  },
  {
    name: 'Socket.IO',
    description: 'Real-time communication and event-driven applications.',
  },
  {
    name: 'BullMQ',
    description: 'Background jobs, queues and asynchronous task processing.',
  },
  {
    name: 'Docker',
    description: 'Containerization and consistent application environments.',
  },
  {
    name: 'AWS',
    description: 'Cloud infrastructure and application deployment.',
  },
];

const secondary = [
  {
    name: 'React.js',
    description: 'Component-based frontend application development.',
  },
  {
    name: 'TypeScript',
    description: 'Type-safe JavaScript development.',
  },
  {
    name: 'JavaScript',
    description: 'Application logic and asynchronous programming.',
  },
  {
    name: 'Tailwind CSS',
    description: 'Utility-first responsive interface styling.',
  },
  {
    name: 'HTML5',
    description: 'Semantic web page structure.',
  },
  {
    name: 'CSS3',
    description: 'Responsive layouts and visual styling.',
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          index="03"
          title="TECHNICAL EXPERTISE"
          className="reveal"
        />

        <h2
          id="expertise-heading"
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Technologies I use to build{' '}
          <span className="text-gradient">
            scalable applications.
          </span>
        </h2>

        <p
          className="reveal mt-5 max-w-2xl text-base leading-relaxed text-ink-200"
          data-reveal-delay="120"
        >
          My technical expertise focuses on Node.js backend
          development, database architecture, API engineering,
          real-time communication, and modern full-stack
          application development.
        </p>

        {/* Primary Expertise */}
        <div
          className="reveal mt-12 rounded-2xl border border-ink-700 bg-ink-900/50 p-7"
          data-reveal-delay="140"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
            Primary Expertise — Backend Development
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {primary.map((tech) => (
              <article
                key={tech.name}
                className="rounded-xl border border-ink-700 bg-ink-950/60 p-4 transition-colors hover:border-accent/40"
              >
                <h3 className="font-semibold text-ink-50">
                  {tech.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  {tech.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Secondary Expertise */}
        <div
          className="reveal mt-6 rounded-2xl border border-ink-700 bg-ink-900/50 p-7"
          data-reveal-delay="180"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal">
            Secondary Expertise — Frontend Development
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secondary.map((tech) => (
              <article
                key={tech.name}
                className="rounded-xl border border-ink-700 bg-ink-950/60 p-4 transition-colors hover:border-signal/40"
              >
                <h3 className="font-semibold text-ink-50">
                  {tech.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  {tech.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
