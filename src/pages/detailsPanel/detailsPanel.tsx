import { useParams } from 'react-router';

export function DetailsPanel() {
  const { id } = useParams();
  return <aside>Character #{id}</aside>;
}
