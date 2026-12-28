import { useCartStore } from '../store/useCartStore';
import type { CartItem, CartState } from '../store/useCartStore';
import { ThemeTypes } from '../types/theme.type';
import { IconMoon } from '../assets/icons/iconMoon';
import { IconSun } from '../assets/icons/iconSun';
import { IconBasket } from '../assets/icons/iconBasket';
import { useTheme } from '../context/themeContext';

type HeaderProps = {
  onOpenCart?: () => void;
};
export const Header = ({ onOpenCart }: HeaderProps) => {
  const { theme, toggleTheme } = useTheme();
  const items = useCartStore((state: CartState) => state.items);
  const totalCount = items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum: number, item: CartItem) => sum + item.price * item.quantity,
    0,
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface rounded-md">
      <div className="mx-auto flex h-16 max-w-layout items-center justify-between gap-space-4 px-space-4 sm:px-space-6">
        <h3 className="text-lg font-semibold tracking-tight text-fg hover:text-fg">Mini-shop</h3>
        <div className="flex items-center gap-space-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === ThemeTypes.DARK ? 'switch to light mode' : 'switch to dark mode'}
            className="flex h-control w-control cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-fg transition-colors hover:bg-bg"
          >
            {theme === ThemeTypes.DARK ? <IconMoon /> : <IconSun />}
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="flex h-control cursor-pointer items-center gap-space-2 rounded-md bg-accent px-space-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover"
          >
            <IconBasket />
            <div className="flex items-center gap-space-1">
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-surface px-1 text-xs font-semibold tabular-nums text-fg shadow-sm ring-1 ring-line">
                {totalCount}
              </span>
              · ${totalPrice.toFixed(2)}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
