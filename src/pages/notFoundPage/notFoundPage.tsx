import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section>
      <h1>404 — Page not found</h1>
      <Link to="/">Back to catalog</Link>
    </section>
  );
}
