'use client';

import { useRouter } from 'next/navigation';

export default function Footer() {
  const router = useRouter();
  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold text-orange-400 mb-4">Restan Bistro</div>
            <div className="text-gray-300 mb-4">
              Experience culinary excellence in the heart of the city. Fresh ingredients, 
              innovative recipes, and exceptional service.
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Facebook</a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Instagram</a>
              <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Twitter</a>
            </div>
          </div>

          <div>
            <div className="text-lg font-semibold mb-4">Quick Links</div>
            <div className="space-y-2">
              <div onClick={() => router.push('/')} className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">Home</div>
              <div onClick={() => router.push('/menu')} className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">Menu</div>
              <div onClick={() => router.push('/about')} className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">About</div>
              <div onClick={() => router.push('/contact')} className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">Contact</div>
            </div>
          </div>

          <div>
            <div className="text-lg font-semibold mb-4">Contact Info</div>
            <div className="space-y-2 text-gray-300">
              <div>123 Bistro Street</div>
              <div>City, State 12345</div>
              <div>Phone: (555) 123-4567</div>
              <div>Email: info@restanbistro.com</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <div>&copy; 2024 Restan Bistro. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}