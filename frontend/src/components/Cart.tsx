'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@apollo/client';
import { CREATE_ORDER_MUTATION } from '@/graphql/queries';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import toast from 'react-hot-toast';

interface CartProps {
  restaurantId: string;
}

export default function Cart({ restaurantId }: CartProps) {
  const { user } = useAuth();
  const { cart, updateQuantity, removeFromCart, clearCart, getTotalAmount } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [createOrder, { loading }] = useMutation(CREATE_ORDER_MUTATION);
  const router = useRouter();

  const canCheckout = ['ADMIN', 'MANAGER'].includes(user?.role || '');

  const handleCheckout = async () => {
    if (!canCheckout) {
      toast.error('Only Admin and Manager can checkout');
      return;
    }

    if (!deliveryAddress.trim()) {
      toast.error('Please enter delivery address');
      return;
    }

    try {
      const { data } = await createOrder({
        variables: {
          input: {
            restaurantId,
            items: cart.map((item) => ({
              menuItemId: item.id,
              quantity: item.quantity,
            })),
            deliveryAddress,
            notes,
          },
        },
      });

      if (data?.createOrder) {
        toast.success('Order placed successfully!');
        clearCart();
        setShowCheckout(false);
        router.push('/orders');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="card p-6">
        <h3 className="text-xl font-bold mb-4">Your Cart</h3>
        <p className="text-gray-500 text-center py-8">Cart is empty</p>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Checkout</h3>
          <button
            onClick={() => setShowCheckout(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Back
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Delivery Address *
            </label>
            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              className="input-field"
              rows={3}
              placeholder="Enter your delivery address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input-field"
              rows={2}
              placeholder="Any special instructions?"
            />
          </div>
        </div>

        <div className="border-t pt-4 mb-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span>₹{getTotalAmount()}</span>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h3 className="text-xl font-bold mb-4">Your Cart</h3>

      <div className="space-y-4 mb-6">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="flex-1">
              <h4 className="font-semibold">{item.name}</h4>
              <p className="text-sm text-gray-600">₹{item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
              >
                -
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 mb-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span>₹{getTotalAmount()}</span>
        </div>
      </div>

      {canCheckout ? (
        <button
          onClick={() => setShowCheckout(true)}
          className="btn-primary w-full"
        >
          Proceed to Checkout
        </button>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded text-sm">
          Only Admin and Manager can checkout
        </div>
      )}
    </div>
  );
}
