import { ArrowUpRight, ExternalLink, Github, FileText } from 'lucide-react';

export type ProjectAction = {
  label: string;
  href: string;
  variant: 'primary' | 'ghost';
  icon: 'details' | 'live' | 'github';
  external?: boolean;
};

const iconMap = {
  details: FileText,
  live: ExternalLink,
  github: Github,
} as const;

type Props = {
  actions: ProjectAction[];
};

export default function ProjectActions({ actions }: Props) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {actions.map((a) => {
        const Icon = iconMap[a.icon];
        const isExternal = a.external ?? a.icon !== 'details';
        return (
          <a
            key={a.label}
            href={a.href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={
              a.variant === 'primary'
                ? 'group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-accent px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-950 transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-4px_rgba(0,255,157,0.55)]'
                : 'group relative inline-flex items-center gap-2 overflow-hidden rounded-lg border border-ink-600 bg-ink-800/60 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-100 backdrop-blur-sm transition-all duration-400 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-[0_0_20px_-6px_rgba(0,255,157,0.35)]'
            }
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Icon className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
            <span className="relative">{a.label}</span>
            {a.icon !== 'details' && (
              <ArrowUpRight className="relative h-3 w-3 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            )}
          </a>
        );
      })}
    </div>
  );
}
