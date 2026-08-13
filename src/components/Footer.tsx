import { Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-ink-700/80 bg-ink-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2 font-mono text-sm text-ink-300">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-ink-600 bg-ink-800 text-accent">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          PS / DEV
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">
          Built with React · Vite · Tailwind
        </p>
      </div>
    </footer>
  );
}
