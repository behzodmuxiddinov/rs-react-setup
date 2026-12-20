import { Link, useLocation, useSearchParams } from 'react-router';
import { getPageItems } from '../utils/pagination';

interface PaginationProps {
  page: number;
  totalPages: number;
}

const base =
  'flex h-11 min-w-11 items-center justify-center rounded-md border px-3.5 font-semibold no-underline';
const idle = `${base} border-line-strong bg-surface text-fg hover:bg-surface-active hover:text-fg`;
const current = `${base} border-accent bg-accent text-on-accent hover:text-on-accent`;
const disabled = `${base} border-line-strong bg-surface text-fg-disabled`;

export function Pagination({ page, totalPages }: PaginationProps) {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  if (totalPages <= 1) return null;
  const toPage = (target: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(target));
    return { pathname, search: params.toString() };
  };
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link to={toPage(page - 1)} className={idle}>
          ‹ Prev
        </Link>
      ) : (
        <span aria-disabled="true" className={disabled}>
          ‹ Prev
        </span>
      )}
      {getPageItems(page, totalPages).map((item, index) =>
        item === 'ellipsis' ? (
          <span key={`e${index}`} className="px-1.5 text-fg-subtle" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={item}
            to={toPage(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={item === page ? current : idle}
          >
            {item}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link to={toPage(page + 1)} className={idle}>
          Next ›
        </Link>
      ) : (
        <span aria-disabled="true" className={disabled}>
          Next ›
        </span>
      )}
    </nav>
  );
}
