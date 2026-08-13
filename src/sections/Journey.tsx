import SectionLabel from '@/components/SectionLabel';

const pillars = [
  {
    title: 'Backend foundations',
    body: 'Scalable REST APIs with Node.js and Express.js, plus authentication, authorization, and role-based access.',
  },
  {
    title: 'Real-time products',
    body: 'Socket.IO communication layers, multi-channel messaging, and reliable event-driven workflows.',
  },
  {
    title: 'Data architecture',
    body: 'MongoDB, PostgreSQL, MySQL, and Redis systems optimized for practical performance and clear domain modeling.',
  },
  {
    title: 'Cloud delivery',
    body: 'Third-party integrations, Docker deployments, CI/CD pipelines, and AWS-based infrastructure.',
  },
];

export default function Journey() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="04" title="EXPERIENCE JOURNEY" className="reveal" />
        <h2
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Production engineering, from API design to <span className="text-gradient">cloud delivery.</span>
        </h2>
        <p className="reveal mt-5 max-w-2xl text-base leading-relaxed text-ink-200" data-reveal-delay="120">
          MERN Stack Developer & Backend Engineer with 4+ years of building dependable systems for
          real-world workflows.
        </p>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="reveal group bg-ink-900/60 p-7 transition-colors hover:bg-ink-800/60"
              data-reveal-delay={String(i * 80)}
            >
              <div className="font-mono text-3xl font-semibold text-ink-600 transition-colors group-hover:text-accent">
                0{i + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink-50">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-200">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
