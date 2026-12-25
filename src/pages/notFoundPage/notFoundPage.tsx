import { Link, useLocation } from 'react-router';
import { ROUTES } from '../../app/path';

export const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <section className="mx-auto flex max-w-prose flex-col items-center gap-4 py-16 text-center">
      <p className="m-0 font-display text-display leading-none font-bold text-accent">404</p>
      <h1 className="m-0 font-display text-3xl font-bold">This dimension doesn’t exist</h1>
      <p className="m-0 leading-relaxed text-fg-soft">
        We couldn’t find <code className="font-mono text-fg">{pathname}</code>. Check the address or
        go back to the catalog.
      </p>
      <Link
        to={{ pathname: ROUTES.catalog, search: '?page=1' }}
        className="mt-2 inline-flex h-input items-center rounded-md bg-accent px-5 text-button font-semibold text-on-accent no-underline transition-colors hover:bg-accent-hover hover:text-on-accent"
      >
        Back to catalog
      </Link>
    </section>
  );
};
