'use client';

import Link from 'next/link';
import Image from 'next/image';

interface RestaurantCardProps {
  restaurant: {
    id: string;
    name: string;
    description?: string;
    imageUrl?: string;
    rating: number;
    city: string;
    address: string;
  };
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurants/${restaurant.id}`}>
      <div className="card hover:scale-105 transition-transform duration-200">
        {restaurant.imageUrl && (
          <div className="relative h-48 w-full">
            <Image
              src={restaurant.imageUrl}
              alt={restaurant.name}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2">{restaurant.name}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {restaurant.description}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">⭐</span>
              <span className="font-semibold">{restaurant.rating}</span>
            </div>
            <span className="text-sm text-gray-500">{restaurant.city}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
