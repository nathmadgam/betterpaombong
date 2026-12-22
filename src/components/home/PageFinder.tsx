import { useEffect, useId, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import {
  findPages,
  loadFinderPages,
  type FinderPage,
} from '../../lib/findPages';

/**
 * Finds a page as you type. It searches the list of pages that comes with the
 * site, so nothing typed here leaves the visitor's device.
 */
export default function PageFinder() {
  const [pages, setPages] = useState<FinderPage[]>([]);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const id = useId();

  useEffect(() => {
    loadFinderPages().then(setPages).catch(console.error);
  }, []);

  const results = useMemo(() => findPages(pages, query), [pages, query]);
  const showResults = open && query.trim().length > 1;

  return (
    <form
      role="search"
      onSubmit={e => {
        e.preventDefault();
        if (results.length > 0) navigate(results[0].to);
      }}
      onFocus={() => setOpen(true)}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={e => {
        if (e.key === 'Escape') setQuery('');
      }}
      className="relative"
    >
      <label htmlFor={id} className="sr-only">
        Search services, offices and barangays
      </label>
      <div className="flex h-14 bg-ed-paper text-ed-ink outline-offset-2 has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-white md:h-16">
        <Search
          className="ml-4 h-5 w-5 shrink-0 self-center text-ed-ink-2 md:ml-5"
          aria-hidden
        />
        <input
          id={id}
          type="search"
          autoComplete="off"
          enterKeyHint="go"
          placeholder="Try cedula or amilyar"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          className="min-w-0 flex-1 bg-transparent px-3 text-lg outline-none placeholder:text-ed-ink-2 md:px-4 [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          className="m-1.5 bg-ed-navy-ink px-5 font-display font-semibold text-white transition-colors hover:bg-ed-navy md:px-7"
        >
          Find
        </button>
      </div>

      <p role="status" className="sr-only">
        {showResults && `${results.length} pages found`}
      </p>

      {showResults && (
        <div className="absolute inset-x-0 top-full z-20 mt-1.5 bg-ed-paper text-ed-ink shadow-[0_18px_40px_-12px_rgb(12_27_51/0.45)]">
          {results.length > 0 ? (
            <ul className="divide-y divide-ed-rule">
              {results.map(({ label, to, section }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex min-h-14 items-center justify-between gap-4 px-4 py-2.5 no-underline -outline-offset-2 hover:bg-ed-navy-tint focus-visible:outline-ed-navy md:px-5"
                  >
                    <span>
                      <span className="block font-semibold leading-snug text-ed-ink group-hover:text-ed-navy">
                        {label}
                      </span>
                      {section && (
                        <span className="block text-sm text-ed-ink-2">
                          {section}
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ed-navy"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4 leading-relaxed text-ed-ink-2 md:px-5">
              No page matches &ldquo;{query.trim()}&rdquo;. Try another word, or
              see{' '}
              <Link
                to="/services"
                className="text-ed-navy underline underline-offset-4 focus-visible:outline-ed-navy"
              >
                all services
              </Link>
              .
            </p>
          )}
        </div>
      )}
    </form>
  );
}
