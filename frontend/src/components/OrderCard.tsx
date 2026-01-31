'use client';

import { useMutation } from '@apollo/client';
import { CANCEL_ORDER_MUTATION } from '@/graphql/queries';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';
import toast from 'react-hot-toast';

interface OrderCardProps {
  order: {
    id: string;
    orderNumber: string;
    status: string;
    totalAmount: number;
    deliveryAddress: string;
    createdAt: string;
    restaurant: {
      id: string;
      name: string;
      imageUrl?: string;
    };
    orderItems: Array<{
      id: string;
      quantity: number;
      price: number;
      menuItem: {
        id: string;
        name: string;
        imageUrl?: string;
      };
    }>;
  };
  onUpdate: () => void;
}

export default function OrderCard({ order, onUpdate }: OrderCardProps) {
  const { user } = useAuth();
  const [cancelOrder, { loading }] = useMutation(CANCEL_ORDER_MUTATION);

  const canCancel = ['ADMIN', 'MANAGER'].includes(user?.role || '');
  const isCancellable = !['DELIVERED', 'CANCELLED'].includes(order.status);

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      await cancelOrder({
        variables: {
          input: { orderId: order.id },
        },
      });
      toast.success('Order cancelled successfully');
      onUpdate();
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel order');
    }
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      PENDING: 'badge-warning',
      CONFIRMED: 'badge-info',
      PREPARING: 'badge-info',
      READY: 'badge-success',
      DELIVERED: 'badge-success',
      CANCELLED: 'badge-danger',
    };
    return badges[status] || 'badge-info';
  };

  return (
    <div className="card p-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Restaurant Info */}
        <div className="flex items-start gap-4">
          {order.restaurant.imageUrl && (
            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={order.restaurant.imageUrl}
                alt={order.restaurant.name}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            <h3 className="text-xl font-bold">{order.restaurant.name}</h3>
            <p className="text-sm text-gray-600">Order #{order.orderNumber}</p>
            <p className="text-xs text-gray-500">
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Order Details */}
        <div className="flex-1">
          <div className="mb-4">
            <span className={`badge ${getStatusBadge(order.status)}`}>
              {order.status}
            </span>
          </div>

          <div className="space-y-2 mb-4">
            {order.orderItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.quantity}x {item.menuItem.name}
                </span>
                <span className="font-semibold">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-3 mb-3">
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span className="text-lg text-primary-600">₹{order.totalAmount}</span>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            <p>
              <strong>Delivery Address:</strong> {order.deliveryAddress}
            </p>
          </div>
        </div>

        {/* Actions */}
        {canCancel && isCancellable && (
          <div className="flex items-start">
            <button
              onClick={handleCancel}
              disabled={loading}
              className="btn-danger"
            >
              {loading ? 'Cancelling...' : 'Cancel Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
