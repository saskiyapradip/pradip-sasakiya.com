
import SectionLabel from '@/components/SectionLabel';
import ProjectActions, { type ProjectAction } from '@/components/ProjectActions';
import { ArrowUpRight } from 'lucide-react';

type Project = {
  index: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  features: string;
  note?: string;
  actions: ProjectAction[];
};

const projects: Project[] = [
  {
    index: '01',
    category: 'REAL-TIME COMMUNICATION',
    title: 'Omni Chat Platform',
    description:
      'A multi-channel customer communication platform that brings WhatsApp, Instagram, Facebook, and Telegram conversations into one unified inbox. Backend functionality includes real-time messaging, conversation management, team collaboration, message handling, and automated workflows.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Express.js'],
    features:
      'Unified inbox · Multi-channel messaging · Real-time updates · Team collaboration · Workflow automation',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '02',
    category: 'CLOUD COMMUNICATION',
    title: 'Call Center Solution',
    description:
      'A call center management platform designed to support customer service and calling operations. Backend features include agent management, call routing, campaign management, live monitoring, real-time dashboards, and agent performance reporting.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Express.js'],
    features:
      'Agent management · Call routing · Campaign management · Live monitoring · Performance analytics',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '03',
    category: 'SCALABLE OPERATIONS',
    title: 'Global Web Dialer',
    description:
      'A web-based dialer platform for managing outbound calling operations across distributed teams. The system includes campaign configuration, lead management, call tracking, real-time reporting, and agent performance monitoring.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Express.js'],
    features:
      'Outbound campaigns · Lead management · Call tracking · Real-time reporting · Agent monitoring',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '04',
    category: 'ENTERPRISE APPLICATION',
    title: 'Employee Management System',
    description:
      'An enterprise employee management application with role-based authentication and access control. The platform supports employee hierarchy management, project assignments, task tracking, reporting, and structured management of employee information.',
    stack: ['Node.js', 'PostgreSQL', 'Sequelize', 'Redis', 'JWT'],
    features:
      'Role-based access control · Authentication · Employee hierarchy · Project assignments · Task tracking',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '05',
    category: 'AUTOMATION & SCHEDULING',
    title: 'Smart Scheduler Platform',
    description:
      'A scheduling and task automation platform built to manage recurring jobs and background operations. The backend uses job queues and scheduled processing to handle reminders, notifications, task execution, and workflow automation.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'BullMQ', 'Express.js', 'Socket.IO'],
    features:
      'Task scheduling · Recurring jobs · Background processing · Notifications · Queue management',
    note:
      'Business impact: Helps reduce repetitive manual operations and organize scheduled tasks through automated workflows and background job processing.',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
];

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="02" title="SELECTED WORK" className="reveal" />

        <h2
          id="work-heading"
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Backend projects and systems I've helped build.
          {' '}
          <span className="text-gradient">
            Engineering at scale.
          </span>
        </h2>

        <p
          className="reveal mt-5 max-w-2xl text-base leading-relaxed text-ink-200"
          data-reveal-delay="120"
        >
          Explore my software development experience across
          real-time communication platforms, call center systems,
          web dialers, enterprise applications, and task automation.
          These projects demonstrate my work with Node.js,
          databases, APIs, real-time technologies, and backend systems.
        </p>

        <div className="mt-14 space-y-5">
          {projects.map((p, i) => (
            <article
              key={p.index}
              aria-labelledby={`project-${p.index}`}
              className="reveal group relative overflow-hidden rounded-2xl border border-ink-700 bg-ink-900/50 p-6 transition-all duration-500 hover:border-accent/40 hover:bg-ink-900 md:p-8"
              data-reveal-delay={String(i * 60)}
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/5 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-300">
                    <span className="text-accent">{p.index}</span>
                    <span className="h-px w-6 bg-ink-500" />
                    <span>{p.category}</span>
                  </div>

                  <h3
                    id={`project-${p.index}`}
                    className="mt-4 flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                  >
                    {p.title}
                    <ArrowUpRight className="h-5 w-5 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-200 sm:text-base">
                    {p.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-ink-600 bg-ink-800/80 px-2.5 py-1 font-mono text-[11px] text-ink-100 transition-colors group-hover:border-accent/30"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-300">
                    {p.features}
                  </p>

                  {p.note && (
                    <p className="mt-4 rounded-lg border-l-2 border-accent/40 bg-accent/5 px-4 py-3 text-xs leading-relaxed text-ink-200">
                      {p.note}
                    </p>
                  )}

                  <ProjectActions actions={p.actions} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
