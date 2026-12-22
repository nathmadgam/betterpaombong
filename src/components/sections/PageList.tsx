import { cn } from '../../lib/utils';
import type { Subcategory } from '../../data/yamlLoader';
import LinkList from '../ui/LinkList';

interface PageListProps {
  pages: Subcategory[];
  layout?: 'list' | 'grid';
  /** Base path for links; pages render as plain entries when omitted. */
  basePath?: string;
}

/** The pages of a category or, without links, the people of an office. */
export default function PageList({
  pages,
  layout = 'list',
  basePath,
}: PageListProps) {
  const columns =
    layout === 'grid' && 'grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3';

  if (basePath) {
    return (
      <LinkList
        className={cn(columns)}
        links={pages.map(page => ({
          label: page.name,
          to: `${basePath}/${page.slug}`,
          description: page.description,
        }))}
      />
    );
  }

  return (
    <ul className={cn('border-b border-ed-rule', columns)}>
      {pages.map(page => (
        <li key={page.name} className="border-t border-ed-rule py-5">
          <h3 className="font-display text-xl font-semibold text-ed-ink">
            {page.name}
          </h3>
          {page.description && (
            <p className="mt-1.5 max-w-[620px] text-[15px] leading-relaxed text-ed-ink-2">
              {page.description}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
