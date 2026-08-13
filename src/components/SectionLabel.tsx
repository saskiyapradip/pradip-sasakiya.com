type Props = {
  index: string;
  title: string;
  className?: string;
};

export default function SectionLabel({ index, title, className = '' }: Props) {
  return (
    <div className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-300 ${className}`}>
      <span className="text-accent">{index}</span>
      <span className="h-px w-8 bg-ink-500" />
      <span>{title}</span>
    </div>
  );
}
