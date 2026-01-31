'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@apollo/client';
import { RESTAURANTS_QUERY } from '@/graphql/queries';
import { useAuth } from '@/contexts/AuthContext';
import RestaurantCard from '@/components/RestaurantCard';
import ProtectedRoute from '@/components/ProtectedRoute';

function RestaurantsPage() {
  const { user } = useAuth();
  const { data, loading, error } = useQuery(RESTAURANTS_QUERY);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading restaurants...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Error loading restaurants: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Restaurants</h1>
        <p className="text-gray-600">
          Discover the best restaurants in India • Logged in as: <span className="font-semibold">{user?.role}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.restaurants?.map((restaurant: any) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>

      {data?.restaurants?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No restaurants found</p>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <ProtectedRoute>
      <RestaurantsPage />
    </ProtectedRoute>
  );
}
