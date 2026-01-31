'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  PAYMENT_METHODS_QUERY,
  CREATE_PAYMENT_METHOD_MUTATION,
  DELETE_PAYMENT_METHOD_MUTATION,
} from '@/graphql/queries';
import ProtectedRoute from '@/components/ProtectedRoute';
import toast from 'react-hot-toast';

function PaymentMethodsPage() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'CREDIT_CARD',
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    expiryYear: '',
    upiId: '',
    isDefault: false,
  });

  const { data, loading, error, refetch } = useQuery(PAYMENT_METHODS_QUERY);
  const [createPaymentMethod, { loading: creating }] = useMutation(
    CREATE_PAYMENT_METHOD_MUTATION
  );
  const [deletePaymentMethod] = useMutation(DELETE_PAYMENT_METHOD_MUTATION);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const input: any = {
        type: formData.type,
        isDefault: formData.isDefault,
      };

      if (['CREDIT_CARD', 'DEBIT_CARD'].includes(formData.type)) {
        input.cardNumber = formData.cardNumber.slice(-4); // Store only last 4 digits
        input.cardHolder = formData.cardHolder;
        input.expiryMonth = parseInt(formData.expiryMonth);
        input.expiryYear = parseInt(formData.expiryYear);
      } else if (formData.type === 'UPI') {
        input.upiId = formData.upiId;
      }

      await createPaymentMethod({ variables: { input } });
      toast.success('Payment method added successfully');
      setShowAddForm(false);
      setFormData({
        type: 'CREDIT_CARD',
        cardNumber: '',
        cardHolder: '',
        expiryMonth: '',
        expiryYear: '',
        upiId: '',
        isDefault: false,
      });
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to add payment method');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this payment method?')) {
      return;
    }

    try {
      await deletePaymentMethod({ variables: { id } });
      toast.success('Payment method deleted');
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete payment method');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading payment methods...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Payment Methods</h1>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary"
          >
            {showAddForm ? 'Cancel' : '+ Add Payment Method'}
          </button>
        </div>

        {showAddForm && (
          <div className="card p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Add Payment Method</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="input-field"
                >
                  <option value="CREDIT_CARD">Credit Card</option>
                  <option value="DEBIT_CARD">Debit Card</option>
                  <option value="UPI">UPI</option>
                  <option value="NET_BANKING">Net Banking</option>
                  <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
                </select>
              </div>

              {['CREDIT_CARD', 'DEBIT_CARD'].includes(formData.type) && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={formData.cardNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, cardNumber: e.target.value })
                      }
                      className="input-field"
                      placeholder="**** **** **** 1234"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Card Holder Name
                    </label>
                    <input
                      type="text"
                      value={formData.cardHolder}
                      onChange={(e) =>
                        setFormData({ ...formData, cardHolder: e.target.value })
                      }
                      className="input-field"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Expiry Month
                      </label>
                      <input
                        type="number"
                        value={formData.expiryMonth}
                        onChange={(e) =>
                          setFormData({ ...formData, expiryMonth: e.target.value })
                        }
                        className="input-field"
                        min="1"
                        max="12"
                        placeholder="MM"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Expiry Year
                      </label>
                      <input
                        type="number"
                        value={formData.expiryYear}
                        onChange={(e) =>
                          setFormData({ ...formData, expiryYear: e.target.value })
                        }
                        className="input-field"
                        min="2024"
                        placeholder="YYYY"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {formData.type === 'UPI' && (
                <div>
                  <label className="block text-sm font-medium mb-2">UPI ID</label>
                  <input
                    type="text"
                    value={formData.upiId}
                    onChange={(e) =>
                      setFormData({ ...formData, upiId: e.target.value })
                    }
                    className="input-field"
                    placeholder="yourname@upi"
                    required
                  />
                </div>
              )}

              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isDefault}
                  onChange={(e) =>
                    setFormData({ ...formData, isDefault: e.target.checked })
                  }
                  className="mr-2"
                />
                <label className="text-sm font-medium">Set as default</label>
              </div>

              <button type="submit" disabled={creating} className="btn-primary w-full">
                {creating ? 'Adding...' : 'Add Payment Method'}
              </button>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {data?.paymentMethods?.map((method: any) => (
            <div key={method.id} className="card p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">
                      {method.type === 'CREDIT_CARD' && '💳'}
                      {method.type === 'DEBIT_CARD' && '💳'}
                      {method.type === 'UPI' && '📱'}
                      {method.type === 'NET_BANKING' && '🏦'}
                      {method.type === 'CASH_ON_DELIVERY' && '💵'}
                    </span>
                    <div>
                      <h3 className="font-bold">{method.type.replace('_', ' ')}</h3>
                      {method.cardNumber && (
                        <p className="text-sm text-gray-600">
                          **** **** **** {method.cardNumber}
                        </p>
                      )}
                      {method.cardHolder && (
                        <p className="text-sm text-gray-600">{method.cardHolder}</p>
                      )}
                      {method.upiId && (
                        <p className="text-sm text-gray-600">{method.upiId}</p>
                      )}
                    </div>
                    {method.isDefault && (
                      <span className="badge badge-success ml-2">Default</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(method.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {(!data?.paymentMethods || data.paymentMethods.length === 0) && !showAddForm && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💳</div>
              <p className="text-gray-600 text-lg mb-4">No payment methods added</p>
              <button onClick={() => setShowAddForm(true)} className="btn-primary">
                Add Your First Payment Method
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ProtectedRoute>
      <PaymentMethodsPage />
    </ProtectedRoute>
  );
}
