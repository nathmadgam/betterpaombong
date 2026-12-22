import * as LucideIcons from 'lucide-react';
import { Link } from 'react-router';
import type { Category } from '../../data/yamlLoader';

type Icon = React.ComponentType<{ className?: string }>;

const findIcon = (name: string) =>
  LucideIcons[name as keyof typeof LucideIcons] as Icon | undefined;

/** Every category of a section, set out like a building directory. */
export default function CategoryDirectory({
  categories,
  basePath,
}: {
  categories: Category[];
  basePath: string;
}) {
  return (
    <ul className="grid gap-x-12 border-b border-ed-rule md:grid-cols-2 xl:grid-cols-3">
      {categories.map(({ category, slug, description, icon }) => {
        const CategoryIcon = findIcon(icon);
        return (
          <li key={slug} className="border-t border-ed-rule">
            <Link
              to={`${basePath}/${slug}`}
              className="group flex h-full gap-4 py-5 no-underline"
            >
              {CategoryIcon && (
                <CategoryIcon className="mt-0.5 h-6 w-6 shrink-0 text-ed-navy" />
              )}
              <span>
                <span className="block font-display text-xl font-semibold leading-snug text-ed-ink underline-offset-4 group-hover:text-ed-navy group-hover:underline">
                  {category}
                </span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-ed-ink-2">
                  {description}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
