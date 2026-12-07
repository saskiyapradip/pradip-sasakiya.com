
import SectionLabel from '@/components/SectionLabel';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  FileText,
  ArrowUpRight,
} from 'lucide-react';

const profiles = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pradip-sasakiya-70195a268/',
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/saskiyapradip',
  },
  {
    icon: FileText,
    label: 'Resume',
    href: '/resume.pdf',
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="05" title="LET'S CONNECT" className="reveal" />

        <h2
          id="contact-heading"
          className="reveal mt-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          data-reveal-delay="80"
        >
          Let's build something{' '}
          <span className="text-gradient">meaningful together.</span>
        </h2>

        <p
          className="reveal mt-5 max-w-2xl text-base leading-relaxed text-ink-200"
          data-reveal-delay="120"
        >
          I'm Pradip Sasakiya, a Node.js Backend Developer
          with 5 years of professional experience. I'm open
          to discussing backend development, API engineering,
          scalable software architecture, technical opportunities,
          and software product collaborations.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <a
            href="mailto:pradipsaskiya2@gmail.com"
            aria-label="Email Pradip Sasakiya"
            className="reveal group flex items-center gap-4 rounded-2xl border border-ink-700 bg-ink-900/50 p-6 transition-all hover:-translate-y-1 hover:border-accent/40"
            data-reveal-delay="80"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-accent">
              <Mail className="h-5 w-5" />
            </span>

            <div className="flex-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">
                Email
              </div>
              <div className="mt-1 text-sm text-ink-50">
                pradipsaskiya2@gmail.com
              </div>
            </div>

            <ArrowUpRight className="h-5 w-5 text-ink-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>

          <a
            href="tel:+919601475417"
            aria-label="Call Pradip Sasakiya"
            className="reveal group flex items-center gap-4 rounded-2xl border border-ink-700 bg-ink-900/50 p-6 transition-all hover:-translate-y-1 hover:border-accent/40"
            data-reveal-delay="140"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-accent">
              <Phone className="h-5 w-5" />
            </span>

            <div className="flex-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300">
                Phone
              </div>
              <div className="mt-1 text-sm text-ink-50">
                +91 96014 75417
              </div>
            </div>

            <ArrowUpRight className="h-5 w-5 text-ink-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>
        </div>

        <div className="reveal mt-10">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-300">
            Professional Profiles
          </h3>

          <div className="mt-4 flex flex-wrap gap-3">
            {profiles.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={label === 'Resume' ? undefined : '_blank'}
                rel={label === 'Resume' ? undefined : 'noopener noreferrer'}
                download={label === 'Resume' ? 'Pradip-Sasakiya-Resume.pdf' : undefined}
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
