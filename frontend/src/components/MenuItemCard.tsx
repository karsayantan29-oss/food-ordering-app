'use client';

import Image from 'next/image';

interface MenuItemCardProps {
  menuItem: {
    id: string;
    name: string;
    description?: string;
    price: number;
    imageUrl?: string;
    isVegetarian: boolean;
    category: string;
  };
  onAddToCart: (menuItem: any) => void;
}

export default function MenuItemCard({ menuItem, onAddToCart }: MenuItemCardProps) {
  return (
    <div className="card">
      {menuItem.imageUrl && (
        <div className="relative h-40 w-full">
          <Image
            src={menuItem.imageUrl}
            alt={menuItem.name}
            fill
            className="object-cover"
          />
          {menuItem.isVegetarian && (
            <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
              🌱 Veg
            </span>
          )}
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold flex-1">{menuItem.name}</h3>
          <span className="text-lg font-bold text-primary-600">
            ₹{menuItem.price}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {menuItem.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 uppercase">
            {menuItem.category}
          </span>
          <button
            onClick={() => onAddToCart(menuItem)}
            className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
