import { useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { callToAction, mainNavigation } from '../../data/navigation';
import { isMeilisearchEnabled } from '../../lib/meilisearch';
import { cn } from '../../lib/utils';
import type { NavigationItem } from '../../types';
import Container from '../ui/Container';
import HotlineBar from './HotlineBar';
import LanguageSelect from './LanguageSelect';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex h-full items-center whitespace-nowrap border-y-[3px] border-transparent font-display text-base font-semibold text-ed-ink-2 no-underline transition-colors hover:text-ed-navy',
    isActive && 'border-b-ed-navy text-ed-navy'
  );

const mobileLinkClass =
  'flex min-h-12 w-full items-center justify-between px-4 md:px-6 font-display text-lg font-semibold text-ed-ink no-underline hover:bg-ed-navy-tint hover:text-ed-navy';

const ctaClass =
  'items-center justify-center whitespace-nowrap bg-ed-navy px-5 font-display text-base font-semibold text-white no-underline transition-colors hover:bg-ed-navy-ink';

interface MenuItemProps {
  item: NavigationItem;
  label: string;
}

/** A top item of the desktop menu, with its pages in a panel below it. */
function DesktopItem({ item, label }: MenuItemProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.href} className={navLinkClass}>
          {label}
        </NavLink>
      </li>
    );
  }

  return (
    <li
      className="relative flex"
      // Touch screens open the panel with the arrow button instead
      onPointerEnter={e => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={e => e.pointerType === 'mouse' && close()}
      onBlur={e => !e.currentTarget.contains(e.relatedTarget) && close()}
      onKeyDown={e => {
        if (e.key !== 'Escape' || !open) return;
        close();
        toggle.current?.focus();
      }}
    >
      <NavLink to={item.href} onClick={close} className={navLinkClass}>
        {label}
      </NavLink>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${label} menu`}
        onClick={() => setOpen(!open)}
        className="flex w-7 items-center justify-center text-ed-ink-2 hover:text-ed-navy"
      >
        <ChevronDown
          className={cn('h-4 w-4 transition-transform', open && 'rotate-180')}
          aria-hidden
        />
      </button>
      <ul
        id={panelId}
        className={cn(
          'absolute -left-5 top-full z-50 border border-ed-rule bg-ed-paper py-2 shadow-[0_12px_28px_-12px_rgb(12_27_51/0.28)] transition-[opacity,transform,visibility] duration-150',
          item.children.length > 8 ? 'grid w-[540px] grid-cols-2' : 'w-72',
          open ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'
        )}
      >
        {item.children.map(child => (
          <li key={child.label}>
            <Link
              to={child.href}
              onClick={close}
              className="block px-5 py-2.5 text-[15px] text-ed-ink-2 no-underline hover:bg-ed-navy-tint hover:text-ed-navy"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** A top item of the phone menu; items with pages fold open. */
function MobileItem({
  item,
  label,
  onNavigate,
}: MenuItemProps & { onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  if (!item.children) {
    return (
      <li>
        <Link to={item.href} onClick={onNavigate} className={mobileLinkClass}>
          {label}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={mobileLinkClass}
      >
        {label}
        <ChevronDown
          className={cn('h-5 w-5 transition-transform', open && 'rotate-180')}
          aria-hidden
        />
      </button>
      <ul id={panelId} hidden={!open} className="bg-ed-paper-2 py-2">
        {item.children.map(child => (
          <li key={child.label}>
            <Link
              to={child.href}
              onClick={onNavigate}
              className="flex min-h-11 items-center px-7 text-base text-ed-ink-2 no-underline hover:text-ed-navy md:px-9"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation('common');
  const rowRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setIsOpen(false);

  // Publish the sticky header's height so in-page anchors and sticky
  // sidebars can clear it (see --header-height in index.css). It has to be
  // known before ScrollToTop jumps to a section named in the address.
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const root = document.documentElement;
    const publish = () =>
      root.style.setProperty('--header-height', `${row.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(row);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--header-height');
    };
  }, []);

  const navLabel = (label: string) =>
    t(`navbar.${label.replace(/ /g, '').toLowerCase()}`, {
      defaultValue: label,
    });

  return (
    <>
      <a
        href="#main"
        className="absolute left-4 top-2 z-[60] -translate-y-20 bg-ed-navy-ink px-4 py-2 font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <HotlineBar />
      <header className="sticky top-0 z-50 border-b border-ed-rule bg-ed-paper print:hidden">
        <div ref={rowRef}>
          <Container className="flex h-16 items-center justify-between gap-6 lg:h-[76px]">
            <Link
              to="/"
              className="flex items-center gap-3 no-underline"
              onClick={closeMenu}
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.svg`}
                alt=""
                width={44}
                height={44}
                className="h-10 w-10 shrink-0 lg:h-11 lg:w-11"
              />
              <span>
                <span className="block whitespace-nowrap font-display text-lg font-bold leading-tight tracking-[-0.01em] text-ed-ink lg:text-xl">
                  {t('site_name')}
                </span>
                <span className="block whitespace-nowrap text-xs text-ed-ink-2">
                  {t('site_tagline')}
                </span>
              </span>
            </Link>

            <nav aria-label="Main" className="hidden h-full lg:block">
              <ul className="flex h-full items-stretch gap-4 xl:gap-8">
                {mainNavigation.map(item => (
                  <DesktopItem
                    key={item.label}
                    item={item}
                    label={navLabel(item.label)}
                  />
                ))}
                {isMeilisearchEnabled && (
                  <li>
                    <NavLink to="/search" className={navLinkClass}>
                      <Search className="h-4 w-4 xl:mr-1.5" aria-hidden />
                      <span className="sr-only xl:not-sr-only">Search</span>
                    </NavLink>
                  </li>
                )}
                <li className="flex items-center">
                  <Link
                    to={callToAction.href}
                    className={cn(ctaClass, 'inline-flex h-11')}
                  >
                    {navLabel(callToAction.label)}
                  </Link>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ed-ink hover:bg-ed-navy-tint hover:text-ed-navy lg:hidden"
            >
              <span className="sr-only">
                {isOpen ? 'Close main menu' : 'Open main menu'}
              </span>
              {isOpen ? (
                <X className="h-6 w-6" aria-hidden />
              ) : (
                <Menu className="h-6 w-6" aria-hidden />
              )}
            </button>
          </Container>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Main"
          hidden={!isOpen}
          className="max-h-[calc(100dvh-var(--header-height,64px))] overflow-y-auto overscroll-contain border-t border-ed-rule bg-ed-paper lg:hidden"
        >
          <ul className="divide-y divide-ed-rule">
            {mainNavigation.map(item => (
              <MobileItem
                key={item.label}
                item={item}
                label={navLabel(item.label)}
                onNavigate={closeMenu}
              />
            ))}
            {isMeilisearchEnabled && (
              <li>
                <Link
                  to="/search"
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  Search
                </Link>
              </li>
            )}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ed-rule px-4 py-4 md:px-6">
            <Link
              to={callToAction.href}
              onClick={closeMenu}
              className={cn(ctaClass, 'inline-flex h-12')}
            >
              {navLabel(callToAction.label)}
            </Link>
            <LanguageSelect className="h-11 border border-ed-rule-strong bg-ed-paper px-2 text-base text-ed-ink hover:border-ed-navy" />
          </div>
        </nav>
      </header>
    </>
  );
}
