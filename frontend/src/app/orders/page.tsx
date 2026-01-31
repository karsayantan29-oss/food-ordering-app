'use client';

import { useQuery } from '@apollo/client';
import { ORDERS_QUERY } from '@/graphql/queries';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import OrderCard from '@/components/OrderCard';

function OrdersPage() {
  const { user } = useAuth();
  const { data, loading, error, refetch } = useQuery(ORDERS_QUERY);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading orders...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Error loading orders: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Orders</h1>
        <p className="text-gray-600">
          View and manage your orders
        </p>
      </div>

      {data?.orders && data.orders.length > 0 ? (
        <div className="space-y-4">
          {data.orders.map((order: any) => (
            <OrderCard key={order.id} order={order} onUpdate={refetch} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🍽️</div>
          <p className="text-gray-600 text-lg mb-4">No orders yet</p>
          <a href="/restaurants" className="btn-primary">
            Browse Restaurants
          </a>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <ProtectedRoute>
      <OrdersPage />
    </ProtectedRoute>
  );
}
