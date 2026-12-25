import { Outlet } from 'react-router';
import { Header } from '../components/header';

export function RootLayout() {
  return (
    <>
      <Header />
      <main className="my-5">
        <Outlet />
      </main>
    </>
  );
}
