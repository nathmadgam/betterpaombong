import { cn } from '../../lib/utils';

interface SectionHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/** Opens a section with its title and, below it, a short introduction. */
export default function SectionHeader({
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 max-md:mb-7', className)}>
      <h2 className="max-w-[850px] font-display text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-ed-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-[680px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
