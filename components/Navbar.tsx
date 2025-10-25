'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Sun className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-green-600">Green Energy</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`${
                isActive('/') ? 'text-green-600' : 'text-gray-700'
              } hover:text-green-600 transition-colors`}
            >
              Accueil
            </Link>
            <Link
              href="/about"
              className={`${
                isActive('/about') ? 'text-green-600' : 'text-gray-700'
              } hover:text-green-600 transition-colors`}
            >
              À propos
            </Link>
            <Link
              href="/contact"
              className={`${
                isActive('/contact') ? 'text-green-600' : 'text-gray-700'
              } hover:text-green-600 transition-colors`}
            >
              Contact
            </Link>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className={`${
                    isActive('/dashboard') ? 'text-green-600' : 'text-gray-700'
                  } hover:text-green-600 transition-colors`}
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Connexion
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-green-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className={`block px-3 py-2 rounded-md ${
                isActive('/') ? 'bg-green-50 text-green-600' : 'text-gray-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/about"
              className={`block px-3 py-2 rounded-md ${
                isActive('/about') ? 'bg-green-50 text-green-600' : 'text-gray-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              À propos
            </Link>
            <Link
              href="/contact"
              className={`block px-3 py-2 rounded-md ${
                isActive('/contact') ? 'bg-green-50 text-green-600' : 'text-gray-700'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className={`block px-3 py-2 rounded-md ${
                    isActive('/dashboard') ? 'bg-green-50 text-green-600' : 'text-gray-700'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-md text-red-600"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="block px-3 py-2 rounded-md bg-green-600 text-white"
                onClick={() => setIsOpen(false)}
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
