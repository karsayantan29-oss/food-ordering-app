'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            🍽️ FoodOrder
          </Link>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link
                  href="/restaurants"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Restaurants
                </Link>
                <Link
                  href="/orders"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Orders
                </Link>
                {user.role === 'ADMIN' && (
                  <Link
                    href="/payment-methods"
                    className="text-gray-700 hover:text-primary-600 font-medium"
                  >
                    Payments
                  </Link>
                )}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <span className="text-2xl">🛒</span>
                    {getTotalItems() > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getTotalItems()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="badge badge-info text-xs">{user.role}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-gray-700 hover:text-red-600 font-medium"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="btn-primary"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
