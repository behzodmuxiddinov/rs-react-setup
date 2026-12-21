import { Fragment, type ReactNode } from 'react';

export interface DetailsItem {
  label: string;
  value: ReactNode;
}

export function DetailsList({ items }: { items: DetailsItem[] }) {
  return (
    <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2.5 text-md">
      {items.map(({ label, value }) => (
        <Fragment key={label}>
          <dt className="text-fg-muted">{label}</dt>
          <dd className="m-0">{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
