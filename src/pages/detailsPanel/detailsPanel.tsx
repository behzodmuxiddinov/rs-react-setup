import { Link, useLoaderData, useLocation, useOutletContext } from 'react-router';
import { ROUTES } from '../../app/path';
import { StatusBadge } from '../../components/statusBadge';
import type { CatalogOutletContext } from '../catalogPage/catalogPage';
import type { detailsLoader } from './detailsLoader';
import { IconX } from '../../assets/icons/iconX';
import { DetailsList } from '../../components/detailsList';

export function DetailsPanel() {
  const character = useLoaderData<typeof detailsLoader>();
  const { search } = useLocation();
  const context = useOutletContext<CatalogOutletContext | undefined>();
  const isDetailsLoading = context?.isDetailsLoading ?? false;
  const fields = [
    { label: 'Species', value: character.species },
    { label: 'Type', value: character.type || '—' },
    { label: 'Gender', value: character.gender },
    { label: 'Origin', value: character.origin.name },
    { label: 'Last location', value: character.location.name },
  ];
  return (
    <aside
      aria-label="Character details"
      aria-busy={isDetailsLoading}
      className={`sticky top-3 flex w-full flex-col gap-4 rounded-xl border border-line-strong bg-surface p-5 transition-opacity lg:w-96 ${
        isDetailsLoading ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-fg-muted">Character #{character.id}</span>
        <Link
          to={{ pathname: ROUTES.characters, search }}
          aria-label="Close details"
          className="flex size-11 items-center justify-center rounded-md border border-line-strong bg-bg text-fg transition-colors hover:bg-surface-active hover:text-fg"
        >
          <IconX className="w-5 h-5" />
        </Link>
      </div>
      <img
        src={character.image}
        alt="character"
        className="aspect-square w-full rounded-lg bg-surface-active object-cover"
      />
      <div className="flex flex-col items-start gap-2">
        <h2 className="m-0 font-display text-2xl font-bold">{character.name}</h2>
        <span className="rounded-pill bg-bg px-2.5 py-1 text-sm">
          <StatusBadge status={character.status} />
        </span>
      </div>
      <DetailsList items={fields} />
    </aside>
  );
}
