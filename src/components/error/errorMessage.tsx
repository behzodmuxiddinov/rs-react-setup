import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { ROUTES } from '../../app/path';

export function ErrorMessage() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText || error.data}`
    : error instanceof Error
      ? error.message
      : 'Something went wrong';

  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-line-strong bg-surface p-6"
    >
      <h2 className="m-0 font-display text-xl font-bold">Couldn’t load data</h2>
      <p className="m-0 text-fg-muted">{message}</p>
      <Link to={{ pathname: ROUTES.characters, search: '?page=1' }}>Back to catalog</Link>
    </div>
  );
}
