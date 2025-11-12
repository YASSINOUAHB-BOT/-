
import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ShoppingCart from './components/ShoppingCart';
import AdminPanel from './components/AdminPanel';
import Background from './components/Background';
import { Product, CartItem } from './types';
import { INITIAL_PRODUCTS } from './constants';

type View = 'store' | 'cart' | 'admin';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentView, setCurrentView] = useState<View>('store');

  const addToCart = useCallback((product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  }, []);

  const updateCartQuantity = useCallback((productId: number, quantity: number) => {
    setCartItems(prevItems => {
      if (quantity <= 0) {
        return prevItems.filter(item => item.id !== productId);
      }
      return prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
    });
  }, []);
  
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id'>) => {
    setProducts(prevProducts => [
      ...prevProducts,
      { ...product, id: Date.now() }
    ]);
    setCurrentView('store');
  }, []);

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const renderView = () => {
    switch (currentView) {
      case 'cart':
        return <ShoppingCart cartItems={cartItems} updateQuantity={updateCartQuantity} onCheckout={clearCart} onClose={() => setCurrentView('store')} />;
      case 'admin':
        return <AdminPanel onAddProduct={addProduct} onClose={() => setCurrentView('store')} />;
      case 'store':
      default:
        return <ProductGrid products={products} onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Background />
      <Header 
        onNavigate={setCurrentView} 
        cartItemCount={cartItemCount}
        currentView={currentView}
      />
      <main className="relative z-10 p-4 pt-20 sm:p-6 sm:pt-24 lg:p-8 lg:pt-28">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
