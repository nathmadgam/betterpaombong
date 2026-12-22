const base =
  'inline-flex min-h-12 items-center justify-center gap-2 px-6 py-2.5 text-center font-display text-base font-semibold no-underline transition-colors';

/** Looks for buttons and for links that act as one. */
export const buttonClass = {
  primary: `${base} bg-ed-navy text-white hover:bg-ed-navy-ink`,
  secondary: `${base} border-[1.5px] border-ed-navy text-ed-navy hover:bg-ed-navy-tint`,
  onDark: `${base} bg-white text-ed-navy-ink hover:bg-ed-navy-tint`,
  onDarkOutline: `${base} border-[1.5px] border-white text-white hover:bg-white/15`,
};
