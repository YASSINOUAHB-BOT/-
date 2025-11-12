import React from 'react';
import { CartItem } from '../types';
import { YOUR_WHATSAPP_NUMBER } from '../constants';

interface ShoppingCartProps {
  cartItems: CartItem[];
  updateQuantity: (productId: number, quantity: number) => void;
  onCheckout: () => void;
  onClose: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({ cartItems, updateQuantity, onCheckout, onClose }) => {
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const messageParts: string[] = ["Hello InstaShop! I'd like to place an order for the following items:"];
    cartItems.forEach(item => {
      messageParts.push(`- ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`);
    });
    messageParts.push(`\n*Total: $${totalPrice.toFixed(2)}*`);
    messageParts.push("\nPlease let me know the next steps.");
    
    const message = encodeURIComponent(messageParts.join('\n'));
    const whatsappUrl = `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    onCheckout();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl w-full max-w-lg m-4 text-white relative max-h-[90vh] flex flex-col">
        <div className="p-4 sm:p-6 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Shopping Cart</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition-colors" aria-label="Close cart">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Your cart is empty.</p>
          ) : (
            <ul className="divide-y divide-gray-700">
              {cartItems.map(item => (
                <li key={item.id} className="flex items-center justify-between py-4">
                  <div className="flex items-center space-x-4">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-gray-400">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center border border-gray-600 rounded-md">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-lg font-bold hover:bg-gray-700 rounded-l-md">-</button>
                      <span className="px-3 py-1 text-center w-12 bg-gray-900">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-lg font-bold hover:bg-gray-700 rounded-r-md">+</button>
                    </div>
                    <button onClick={() => updateQuantity(item.id, 0)} className="text-red-500 hover:text-red-400" aria-label={`Remove ${item.name}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-gray-700 mt-auto">
            <div className="flex justify-between items-center text-lg mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-bold text-teal-400">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 rounded-lg transition-colors duration-300"
            >
              Checkout via WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;