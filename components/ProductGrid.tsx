import React from 'react';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart }) => {
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product) => (
          <div key={product.id} className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-teal-500/30 hover:border-teal-500">
            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="p-4 flex flex-col justify-end absolute bottom-0 left-0 right-0 text-white">
              <h3 className="text-sm font-semibold truncate">{product.name}</h3>
              <div className="flex justify-between items-center mt-2">
                <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
                <button
                  onClick={() => onAddToCart(product)}
                  className="bg-teal-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-teal-600 transition-colors transform-gpu translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-300 ease-in-out"
                  aria-label={`Add ${product.name} to cart`}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
