import {
  Children,
  Fragment,
  isValidElement,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { List, Table } from 'lucide-react';
import { nodeText } from './headings';
import type { TypographyTheme } from './typographyThemes';
import { cn } from './utils';

interface Cell {
  content: ReactNode;
  style?: CSSProperties;
}

type View = 'table' | 'list';
type Parent = { children?: ReactNode; style?: CSSProperties };

const SMALL_SCREEN = '(max-width: 639px)';

function onScreenChange(notify: () => void) {
  const media = window.matchMedia(SMALL_SCREEN);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}

const isSmallScreen = () => window.matchMedia(SMALL_SCREEN).matches;

/** The elements directly inside a table, a section or a row. */
const elementsIn = (node: ReactNode) =>
  Children.toArray(node).filter((child): child is ReactElement<Parent> =>
    isValidElement(child)
  );

/** The rows of a thead or tbody, as cells that keep their links and bold. */
const rowsIn = (section: ReactNode): Cell[][] =>
  elementsIn(section).map(row =>
    elementsIn(row.props.children).map(({ props }) => ({
      content: props.children,
      style: props.style,
    }))
  );

const hasText = ({ content }: Cell) => nodeText(content).trim() !== '';

// Phone numbers and amounts stay on one line
const isShort = ({ content }: Cell) => nodeText(content).length <= 14;

const views = [
  { id: 'list', label: 'List', Icon: List },
  { id: 'table', label: 'Table', Icon: Table },
] as const;

/**
 * A table from a content page. Two columns fit on any screen. Wider tables
 * become a list on phones, with buttons to see the table instead.
 */
export const TableWithToggle = ({
  children,
  theme,
}: {
  children?: ReactNode;
  theme: TypographyTheme;
}) => {
  const [choice, setChoice] = useState<View>('list');
  const smallScreen = useSyncExternalStore(onScreenChange, isSmallScreen);

  const [head, ...bodies] = elementsIn(children);
  const header = rowsIn(head?.props.children)[0] ?? [];
  const rows = bodies.flatMap(body => rowsIn(body.props.children));

  const isWide = header.length > 2;
  const canSwitch = isWide && smallScreen;
  const styles = theme.components;

  return (
    <div className="mb-6">
      {canSwitch && (
        <div
          role="group"
          aria-label="Show these rows as"
          className="mb-4 flex gap-2"
        >
          {views.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={choice === id}
              onClick={() => setChoice(id)}
              className={cn(
                'flex min-h-11 items-center gap-2 border px-4 text-sm font-medium transition-colors',
                choice === id
                  ? 'border-ed-navy bg-ed-navy text-white'
                  : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
              )}
            >
              <Icon size={16} aria-hidden />
              {label}
            </button>
          ))}
        </div>
      )}

      {canSwitch && choice === 'list' ? (
        <ul className="border-t border-ed-rule">
          {rows.map(([name, ...details], index) => (
            <li key={index} className="border-b border-ed-rule py-4">
              <div className="font-display text-lg font-semibold leading-snug text-ed-ink">
                {name.content}
              </div>
              <dl className="mt-2 grid grid-cols-[5.25rem_minmax(0,1fr)] gap-x-3 gap-y-1.5">
                {details.map(
                  (cell, column) =>
                    hasText(cell) && (
                      <Fragment key={column}>
                        <dt className="text-sm leading-6 text-ed-ink-2">
                          {header[column + 1].content}
                        </dt>
                        <dd className="break-words text-[15px] leading-6 tabular-nums text-ed-ink">
                          {cell.content}
                        </dd>
                      </Fragment>
                    )
                )}
              </dl>
            </li>
          ))}
        </ul>
      ) : (
        <div className="overflow-x-auto">
          <table className={cn(styles.table, isWide && 'sticky-table')}>
            {header.some(hasText) && (
              <thead className={styles.thead}>
                <tr className={styles.tr}>
                  {header.map((cell, column) => (
                    <th
                      key={column}
                      scope="col"
                      className={styles.th}
                      style={cell.style}
                    >
                      {cell.content}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className={styles.tbody}>
              {rows.map(([name, ...details], index) => (
                <tr key={index} className={styles.tr}>
                  <th
                    scope="row"
                    className={cn(
                      styles.td,
                      'w-32 font-medium text-ed-ink sm:w-48'
                    )}
                    style={name.style}
                  >
                    {name.content}
                  </th>
                  {details.map((cell, column) => (
                    <td
                      key={column}
                      className={cn(
                        styles.td,
                        isShort(cell) && 'whitespace-nowrap'
                      )}
                      style={cell.style}
                    >
                      {cell.content}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
