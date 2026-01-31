'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/restaurants');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-orange-100">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            🍽️ Food Ordering App
          </h1>
          <p className="text-2xl text-gray-700 mb-8">
            Order delicious food from the best restaurants in India
          </p>
          <p className="text-lg text-gray-600 mb-12">
            Role-based access control • Secure payments • Fast delivery
          </p>

          <div className="flex gap-4 justify-center mb-16">
            <Link
              href="/login"
              className="btn-primary text-lg px-8 py-3"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="btn-secondary text-lg px-8 py-3"
            >
              Register
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="card p-6">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="text-xl font-bold mb-2">Admin</h3>
              <p className="text-gray-600">
                Full access: View, order, checkout, cancel, and manage payment methods
              </p>
            </div>

            <div className="card p-6">
              <div className="text-4xl mb-4">👨‍💻</div>
              <h3 className="text-xl font-bold mb-2">Manager</h3>
              <p className="text-gray-600">
                Can view restaurants, create orders, checkout, and cancel orders
              </p>
            </div>

            <div className="card p-6">
              <div className="text-4xl mb-4">👤</div>
              <h3 className="text-xl font-bold mb-2">Member</h3>
              <p className="text-gray-600">
                Can view restaurants and menu items, add items to cart
              </p>
            </div>
          </div>

          <div className="mt-16 p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-4">Demo Credentials</h3>
            <div className="grid md:grid-cols-3 gap-4 text-left">
              <div>
                <p className="font-semibold">Admin</p>
                <p className="text-sm text-gray-600">admin@foodorder.com</p>
                <p className="text-sm text-gray-600">Password123!</p>
              </div>
              <div>
                <p className="font-semibold">Manager</p>
                <p className="text-sm text-gray-600">manager@foodorder.com</p>
                <p className="text-sm text-gray-600">Password123!</p>
              </div>
              <div>
                <p className="font-semibold">Member</p>
                <p className="text-sm text-gray-600">member@foodorder.com</p>
                <p className="text-sm text-gray-600">Password123!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
