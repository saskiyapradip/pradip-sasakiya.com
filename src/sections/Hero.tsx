
import {
  Github,
  Linkedin,
  Download,
  FolderGit2,
  Sparkles,
} from 'lucide-react';

const statusLines = [
  'SYSTEM // ONLINE',
  'BUILDING FOR SCALE',
  'BACKEND ENGINEERING',
  "socket.emit('build')",
];

const ctaButtons = [
  {
    label: 'View Projects',
    href: '#work',
    icon: FolderGit2,
    external: false,
    download: false,
  },
  {
    label: 'Download Resume',
    href: '/resume.pdf',
    icon: Download,
    external: false,
    download: true,
  },
  {
    label: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/pradip-sasakiya-70195a268/',
    icon: Linkedin,
    external: true,
    download: false,
  },
  {
    label: 'GitHub Profile',
    href: 'https://github.com/saskiyapradip',
    icon: Github,
    external: true,
    download: false,
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative min-h-screen overflow-hidden pt-28"
    >
      <div className="absolute inset-0 grid-bg opacity-60" />

      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-signal/10 blur-[120px]" />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-accent animate-fade-in">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
          Backend Developer | Open to Opportunities
        </div>

        <div className="mt-2 mb-8 flex flex-wrap items-center gap-3">
          {ctaButtons.map((btn) => {
            const Icon = btn.icon;

            return (
              <a
                key={btn.label}
                href={btn.href}
                {...(btn.external
                  ? {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    }
                  : {})}
                {...(btn.download
                  ? { download: 'Pradip-Sasakiya-Resume.pdf' }
                  : {})}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-100 backdrop-blur-md transition-all duration-400 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/10 hover:text-accent hover:shadow-[0_8px_32px_-8px_rgba(0,255,157,0.35)]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <Icon className="relative h-4 w-4 transition-transform duration-300 group-hover:scale-110" />

                <span className="relative">{btn.label}</span>
              </a>
            );
          })}
        </div>

        <h1
          id="hero-heading"
          className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          I'm Pradip Sasakiya.
          <br />
          <span className="text-gradient">
            Node.js Backend Developer
          </span>
          <br />
          <span className="text-ink-300">
            TypeScript & MERN Stack
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">
          I'm Pradip Sasakiya, a Backend Developer with 5 years
          of professional experience building scalable web
          applications, REST APIs, real-time communication
          platforms, and enterprise software. My expertise
          includes Node.js, JavaScript, TypeScript, Express.js,
          PostgreSQL, MySQL, Prisma, MongoDB, Redis, and
          background job processing. I also work with React.js,
          Docker, AWS, and third-party API integrations.
        </p>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 md:grid-cols-4">
          {statusLines.map((line, i) => (
            <div
              key={line}
              className="bg-ink-900/80 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300 animate-fade-in"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="mr-2 text-accent">$</span>
              {line}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-6 pb-10">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-400">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Scroll to explore
          <span className="h-px flex-1 bg-gradient-to-r from-ink-600 to-transparent" />
        </div>
      </div>
    </section>
  );
}
