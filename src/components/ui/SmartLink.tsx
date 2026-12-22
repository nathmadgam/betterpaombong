import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/**
 * A link that works for both kinds of address: pages of this site open without
 * a reload, other websites open in a new tab.
 */
export default function SmartLink({
  href,
  className,
  children,
}: SmartLinkProps) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}
