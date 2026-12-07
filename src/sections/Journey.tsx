
import SectionLabel from '@/components/SectionLabel';

const pillars = [
  {
    title: 'Backend Development',
    body: 'Building REST APIs, backend services, authentication systems, authorization, and scalable application architecture using Node.js, Express.js, and TypeScript.',
  },
  {
    title: 'Database Architecture',
    body: 'Working with PostgreSQL, MySQL, Prisma, MongoDB, and Redis for database modeling, query optimization, caching, and reliable data management.',
  },
  {
    title: 'Real-Time Applications',
    body: 'Developing real-time communication systems, event-driven workflows, multi-channel messaging, and background job processing using Socket.IO, Redis, and BullMQ.',
  },
  {
    title: 'Integrations & Deployment',
    body: 'Integrating third-party APIs, payment gateways, and external services while working with Docker, AWS, CI/CD pipelines, and production deployment workflows.',
  },
];

export default function Journey() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          index="04"
          title="EXPERIENCE JOURNEY"
          className="reveal"
        />

        <h2
          id="experience-heading"
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Building backend systems from API design to{' '}
          <span className="text-gradient">
            production deployment.
          </span>
        </h2>

        <p
          className="reveal mt-5 max-w-2xl text-base leading-relaxed text-ink-200"
          data-reveal-delay="120"
        >
          I'm Pradip Sasakiya, a Backend Developer with 5 years
          of professional experience building APIs, database-driven
          applications, real-time systems, and business software.
          My work focuses on Node.js, TypeScript, SQL databases,
          backend architecture, and third-party integrations.
        </p>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <article
              key={p.title}
              className="reveal group bg-ink-900/60 p-7 transition-colors hover:bg-ink-800/60"
              data-reveal-delay={String(i * 80)}
            >
              <div className="font-mono text-3xl font-semibold text-ink-600 transition-colors group-hover:text-accent">
                0{i + 1}
              </div>

              <h3 className="mt-4 text-lg font-semibold text-ink-50">
                {p.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-200">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
