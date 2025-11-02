'use client';

import { useRouter } from 'next/navigation';
import { MenuCard } from '../components/Card';

export default function Home() {
  const router = useRouter();
  const featuredDishes = [
    {
      id: 1,
      title: "Cheese Pizza",
      description: "Cheese pizza is a classic dish with a base of leavened dough topped with tomato sauce and a generous layer of melted cheese, typically mozzarella.",
      price: "99-499",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp3A5zYZpeLe-TUhmkcUB9SteehXmOOfo3OQ&s"
    },
    {
      id: 2,
      title: "Hamburger",
      description: "Cheese pizza is a classic dish with a base of leavened dough topped with tomato sauce and a generous layer of melted cheese, typically mozzarella.",
      price: "60-500",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH0zsV4IVdUOCXjAR193umMTmsiEVXM_oczQ&s"
    },
    {
      id: 3,
      title: "Sushi",
      description: "Cheese pizza is a classic dish with a base of leavened dough topped with tomato sauce and a generous layer of melted cheese, typically mozzarella.",
      price: "227-500",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Sushi_platter.jpg/330px-Sushi_platter.jpg"
    }
  ];

  return (
    <div>
      <div className="relative h-screen flex items-center justify-center bg-gradient-to-r from-black/50 to-black/30">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEcpN_xgS9P6oRIIWajGpMIGDMKLx8MdnHzA&s')"
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <div className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to <div className="text-orange-400 inline">Restan Bistro</div>
          </div>
          <div className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Experience culinary excellence with fresh ingredients and innovative flavors
          </div>
          <div className="space-x-4">
            <div 
              onClick={() => router.push('/menu')}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg text-lg font-semibold inline-block cursor-pointer"
            >
              View Menu
            </div>
            <div 
              onClick={() => router.push('/book-table')}
              className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-lg text-lg font-semibold inline-block cursor-pointer"
            >
              Book Table
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Dishes
            </div>
            <div className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover our chef's signature creations, crafted with the finest ingredients
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <MenuCard
                key={dish.id}
                image={dish.image}
                title={dish.title}
                description={dish.description}
                price={dish.price}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </div>
              <div className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Founded in 2020, Restan Bistro has been serving exceptional cuisine 
                that combines traditional techniques with modern innovation. Our passionate 
                team of chefs creates memorable dining experiences using locally sourced, 
                seasonal ingredients.
              </div>
              <div 
                onClick={() => router.push('/about')}
                className="text-orange-600 dark:text-orange-400 hover:text-orange-700 font-semibold text-lg cursor-pointer"
              >
                Learn More About Us →
              </div>
            </div>
            <div>
              <div 
                className="rounded-lg shadow-lg w-full h-96 bg-cover bg-center"
                style={{ backgroundImage: "url('https://img.freepik.com/free-photo/woman-chef-cooking-vegetables-pan_1303-22287.jpg?semt=ais_hybrid&w=740&q=80')" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-600 dark:bg-gray-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="text-4xl font-bold text-white mb-4">
            Ready for an Unforgettable Experience?
          </div>
          <div className="text-xl text-orange-100 mb-8">
            Reserve your table today and let us create a memorable dining experience for you
          </div>
          <div 
            onClick={() => router.push('/book-table')}
            className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg text-lg font-semibold inline-block cursor-pointer"
          >
            Book Your Table
          </div>
        </div>
      </div>
    </div>
  );
}