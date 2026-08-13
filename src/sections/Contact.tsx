import SectionLabel from '@/components/SectionLabel';
import { Mail, Phone, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[150px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="04" title="LET'S BUILD" className="reveal" />
        <h2
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Have a product challenge <span className="text-gradient">worth solving?</span>
        </h2>
        <p className="reveal mt-5 max-w-2xl text-base leading-relaxed text-ink-200" data-reveal-delay="120">
          I'm available for full-stack development, backend architecture, and scalable product
          engineering conversations.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <a
            href="mailto:pradipsaskiya2@gmail.com"
            className="reveal group flex items-center gap-4 rounded-2xl border border-ink-700 bg-ink-900/50 p-6 transition-all hover:border-accent/40 hover:-translate-y-1"
            data-reveal-delay="80"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-accent">
              <Mail className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">Email</div>
              <div className="mt-1 text-sm text-ink-50">pradipsaskiya2@gmail.com</div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-ink-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>

          <a
            href="tel:+919601475417"
            className="reveal group flex items-center gap-4 rounded-2xl border border-ink-700 bg-ink-900/50 p-6 transition-all hover:border-accent/40 hover:-translate-y-1"
            data-reveal-delay="140"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-accent">
              <Phone className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">Phone</div>
              <div className="mt-1 text-sm text-ink-50">+91 96014 75417</div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-ink-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>
        </div>

        <div className="reveal mt-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-300">
            PROFESSIONAL PROFILES
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Github, label: 'GitHub' },
              { icon: FileText, label: 'Resume' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-ink-600 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-100 transition-all hover:border-accent/40 hover:text-accent"
              >
                <Icon className="h-4 w-4" />
                {label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
