import { useEffect, useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-ink-700/80 bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-2 font-mono text-sm font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-ink-600 bg-ink-800 text-accent transition-colors group-hover:border-accent/50">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="text-ink-100">PS</span>
          <span className="text-ink-400">/ DEV</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-xs uppercase tracking-[0.2em] text-ink-200 transition-colors hover:text-accent"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-all hover:bg-accent hover:text-ink-950"
          >
            Available
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-ink-600 text-ink-100 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-ink-700/60 bg-ink-950/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? 'max-h-72' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 font-mono text-sm uppercase tracking-[0.2em] text-ink-200 transition-colors hover:bg-ink-800 hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
