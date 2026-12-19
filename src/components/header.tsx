import { Link, NavLink } from 'react-router';
import { ROUTES } from '../app/path';
import { InnerCircleIcon } from '../assets/icons/iconInnerCircle';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-md px-space-4 py-space-3 text-base font-medium no-underline transition-colors',
    isActive
      ? 'bg-surface-active text-fg hover:text-fg'
      : 'text-fg-muted hover:bg-surface-active hover:text-fg',
  ].join(' ');

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-space-4 rounded-xl border border-line bg-header px-space-6 py-space-4">
      <Link
        to={ROUTES.characters}
        className="flex items-center gap-space-1 text-fg no-underline hover:text-fg"
      >
        <InnerCircleIcon className="w-6 h-6 text-accent" />
        <span className="font-display text-xl font-bold">Character catalog</span>
      </Link>

      <nav aria-label="Main" className="flex gap-space-1">
        <NavLink to={ROUTES.characters} className={navLinkClass}>
          Catalog
        </NavLink>
        <NavLink to={ROUTES.about} className={navLinkClass}>
          About
        </NavLink>
      </nav>
    </header>
  );
}
