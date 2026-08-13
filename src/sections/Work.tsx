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
      'Developed a multi-channel communication platform integrating WhatsApp, Instagram, Facebook, and Telegram into a unified inbox. Built real-time messaging, team collaboration tools, conversation management, automated workflows, and platform-specific messaging support.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Express.js'],
    features:
      'Multi-platform messaging · Real-time communication · Team collaboration · Workflow automation',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '02',
    category: 'CLOUD COMMUNICATION',
    title: 'Call Center Solution',
    description:
      'Built a scalable call center platform with agent management, intelligent call routing, campaign management, live monitoring, real-time dashboards, and performance analytics for customer support operations.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Express.js'],
    features: 'Agent management · Call routing · Live monitoring · Analytics dashboard',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '03',
    category: 'SCALABLE OPERATIONS',
    title: 'Global Web Dialer',
    description:
      'Developed a high-performance web dialer platform supporting outbound campaigns, lead management, call tracking, real-time reporting, and agent performance monitoring for distributed teams.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Express.js'],
    features: 'Campaign management · Lead tracking · Real-time reporting · Performance monitoring',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '04',
    category: 'ENTERPRISE APPLICATION',
    title: 'Employee Management System',
    description:
      'Built a role-based employee management platform featuring authentication, hierarchy management, project assignments, task tracking, reporting, and secure access control for enterprise teams.',
    stack: ['Node.js', 'PostgreSQL', 'Sequelize', 'Redis', 'JWT'],
    features:
      'Role-based access · Authentication & authorization · Employee hierarchy · Reporting',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
  {
    index: '05',
    category: 'AUTOMATION & SCHEDULING',
    title: 'Smart Scheduler Platform',
    description:
      'Developed a scheduling and automation platform that enables users to create, manage, and execute scheduled tasks efficiently. The system supports recurring jobs, reminders, notifications, task tracking, and automated workflows while ensuring reliability and scalability.',
    stack: ['Node.js', 'MongoDB', 'Redis', 'BullMQ', 'Express.js', 'Socket.IO'],
    features:
      'Task scheduling · Recurring jobs · Real-time status · Notifications · Queue processing · Background reliability',
    note: 'Business impact: Automated repetitive operations, reduced manual effort, and improved workflow efficiency through intelligent scheduling and queue management.',
    actions: [
      { label: 'View Details', href: '#work', variant: 'primary', icon: 'details' },
    ],
  },
];

export default function Work() {
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[160px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="02" title="SELECTED WORK" className="reveal" />
        <h2
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Systems where engineering meets <span className="text-gradient">momentum.</span>
        </h2>

        <div className="mt-14 space-y-5">
          {projects.map((p, i) => (
            <article
              key={p.index}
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
                  <h3 className="mt-4 flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl">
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
