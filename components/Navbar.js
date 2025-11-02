'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div onClick={() => router.push('/')} className="text-2xl font-bold text-orange-600 dark:text-orange-400 cursor-pointer">
              Restan Bistro
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <div onClick={() => router.push('/')} className="text-gray-700 dark:text-gray-300 hover:text-orange-600 cursor-pointer">
              Home
            </div>
            <div onClick={() => router.push('/menu')} className="text-gray-700 dark:text-gray-300 hover:text-orange-600 cursor-pointer">
              Menu
            </div>
            <div onClick={() => router.push('/about')} className="text-gray-700 dark:text-gray-300 hover:text-orange-600 cursor-pointer">
              About
            </div>
            <div onClick={() => router.push('/contact')} className="text-gray-700 dark:text-gray-300 hover:text-orange-600 cursor-pointer">
              Contact
            </div>
            <div onClick={() => router.push('/book-table')} className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 cursor-pointer">
              Book Table
            </div>
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-300 cursor-pointer"
            >
              <div className="h-6 w-6">
                {isOpen ? (
                  <div>✕</div>
                ) : (
                  <div>☰</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-t dark:border-gray-700">
              <div onClick={() => router.push('/')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 cursor-pointer">
                Home
              </div>
              <div onClick={() => router.push('/menu')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 cursor-pointer">
                Menu
              </div>
              <div onClick={() => router.push('/about')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 cursor-pointer">
                About
              </div>
              <div onClick={() => router.push('/contact')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 cursor-pointer">
                Contact
              </div>
              <div onClick={() => router.push('/book-table')} className="block px-3 py-2 bg-orange-600 text-white rounded-lg mx-3 cursor-pointer">
                Book Table
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}