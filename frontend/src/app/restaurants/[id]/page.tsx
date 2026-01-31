'use client';

import { useQuery } from '@apollo/client';
import { RESTAURANT_QUERY } from '@/graphql/queries';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import MenuItemCard from '@/components/MenuItemCard';
import Cart from '@/components/Cart';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { use } from 'react';

function RestaurantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { data, loading, error } = useQuery(RESTAURANT_QUERY, {
    variables: { id },
  });

  const handleAddToCart = (menuItem: any) => {
    addToCart(
      {
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: 1,
        imageUrl: menuItem.imageUrl,
      },
      id
    );
    toast.success(`${menuItem.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading restaurant...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Error loading restaurant: {error.message}
        </div>
      </div>
    );
  }

  const restaurant = data?.restaurant;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-6">
            {restaurant.imageUrl && (
              <div className="relative w-full md:w-48 h-48 rounded-lg overflow-hidden">
                <Image
                  src={restaurant.imageUrl}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
              <p className="text-gray-600 mb-4">{restaurant.description}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <span className="font-semibold">Rating:</span> ⭐ {restaurant.rating}
                </div>
                <div>
                  <span className="font-semibold">Address:</span> {restaurant.address}, {restaurant.city}
                </div>
                <div>
                  <span className="font-semibold">Phone:</span> {restaurant.phone}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-6">Menu</h2>

            {restaurant.menuItems && restaurant.menuItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurant.menuItems.map((item: any) => (
                  <MenuItemCard
                    key={item.id}
                    menuItem={item}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">No menu items available</p>
              </div>
            )}
          </div>

          {/* Cart Sidebar */}
          <div className="hidden lg:block w-80">
            <div className="sticky top-4">
              <Cart restaurantId={id} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Cart */}
      <div className="lg:hidden fixed bottom-4 right-4">
        <Cart restaurantId={id} />
      </div>
    </div>
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <ProtectedRoute>
      <RestaurantDetailPage params={params} />
    </ProtectedRoute>
  );
}
