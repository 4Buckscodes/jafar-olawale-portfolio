import type { TechKey } from '@/data/projects';
import { TECH, TechIcon } from './TechIcon';

/**
 * A row of technology marks. With `showLabels` each mark is paired with its
 * name; without, the icons keep their accessible brand name through TechIcon.
 */
export function TechStack({
  stack,
  showLabels = true,
  className = '',
  itemClassName = '',
  iconClassName = 'h-4 w-4',
}: {
  stack: TechKey[];
  showLabels?: boolean;
  className?: string;
  itemClassName?: string;
  iconClassName?: string;
}) {
  if (!stack.length) return null;
  return (
    <ul className={`flex flex-wrap items-center ${className}`} aria-label="Tech stack">
      {stack.map((t) => (
        <li
          key={t}
          className={`inline-flex items-center ${itemClassName}`}
          title={showLabels ? undefined : TECH[t].label}
        >
          <TechIcon tech={t} className={iconClassName} decorative={showLabels} />
          {showLabels ? <span>{TECH[t].label}</span> : null}
        </li>
      ))}
    </ul>
  );
}
