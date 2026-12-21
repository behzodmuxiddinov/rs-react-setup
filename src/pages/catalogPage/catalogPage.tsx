import {
  matchPath,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigation,
  useParams,
} from 'react-router';
import { ROUTES } from '../../app/path';
import { CharacterList } from '../../components/characterList';
import { Loader } from '../../components/loader';
import { Pagination } from '../../components/pagination';
import { SearchBar } from '../../components/searchBar';
import type { catalogLoader } from './catalogLoader';

export type CatalogOutletContext = { isDetailsLoading: boolean };

export function CatalogPage() {
  const { results, info, page, search } = useLoaderData<typeof catalogLoader>();
  const navigation = useNavigation();
  const location = useLocation();
  const { id: currentId } = useParams();

  const next = navigation.state === 'loading' ? navigation.location : undefined;
  const nextId = next ? matchPath(ROUTES.characterDetails, next.pathname)?.params.id : undefined;

  const isLoadingList = !!next && next.search !== location.search;
  const isLoadingDetails = nextId !== undefined && nextId !== currentId;
  const isOpeningDetails = isLoadingDetails && currentId === undefined;

  const countLabel = search
    ? `${info.count} results for “${search}” · page ${page} of ${info.pages}`
    : `${info.count} characters · page ${page} of ${info.pages}`;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="m-0 font-display text-3xl font-bold">Characters</h1>
          <p className="m-0 mt-1.5 text-fg-muted">{info.count > 0 ? countLabel : ' '}</p>
        </div>
        <SearchBar />
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <section
          aria-label="Character list"
          aria-busy={isLoadingList}
          className={`flex min-w-0 flex-1 flex-col gap-5 transition-opacity ${isLoadingList ? 'opacity-50' : ''}`}
        >
          <CharacterList characters={results} />
          <Pagination page={page} totalPages={info.pages} />
        </section>

        {isOpeningDetails ? (
          <aside className="w-full rounded-xl border border-line-strong bg-surface lg:w-96">
            <Loader label="Loading character…" />
          </aside>
        ) : (
          <Outlet context={{ isDetailsLoading: isLoadingDetails } satisfies CatalogOutletContext} />
        )}
      </div>
    </div>
  );
}
