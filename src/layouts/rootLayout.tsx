import { Outlet } from 'react-router';
import { Header } from '../components/header';
import { CartDrawer } from '../components/cartDrawer';
import { useState } from 'react';

export function RootLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <>
      <Header onOpenCart={() => setIsCartOpen(true)} />
      <main className="my-5">
        <Outlet />
      </main>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
