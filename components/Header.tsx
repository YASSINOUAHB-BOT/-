import React from 'react';
import { ShoppingCartIcon, UserCogIcon, StoreIcon } from './IconComponents';

type View = 'store' | 'cart' | 'admin';

interface HeaderProps {
  onNavigate: (view: View) => void;
  cartItemCount: number;
  currentView: View;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, cartItemCount, currentView }) => {
  
  const navItemClasses = "p-2 rounded-full transition-colors duration-300";
  const activeNavItemClasses = "bg-teal-500 text-white";
  const inactiveNavItemClasses = "text-gray-300 hover:bg-gray-700 hover:text-white";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => onNavigate('store')} className="text-2xl font-bold tracking-wider text-white flex items-center gap-2">
            <StoreIcon className="w-6 h-6 text-teal-400" />
            InstaShop
          </button>
          <nav className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={() => onNavigate('admin')}
              className={`${navItemClasses} ${currentView === 'admin' ? activeNavItemClasses : inactiveNavItemClasses}`}
              aria-label="Admin Panel"
            >
              <UserCogIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className={`${navItemClasses} relative ${currentView === 'cart' ? activeNavItemClasses : inactiveNavItemClasses}`}
              aria-label="Shopping Cart"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {cartItemCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
