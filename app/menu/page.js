'use client';

import { MenuCard } from '../../components/Card';

export default function Menu() {
  const menuCategories = [
    {
      name: "Appetizers",
      items: [
        {
          id: 1,
          title: "Onion Rings",
          description: "Onion rings are crispy, deep-fried cross-sectional slices of onion coated in a seasoned batter or breadcrumbs",
          price: "50",
          image: "https://media.istockphoto.com/id/865789218/photo/onion-rings-with-ketchup.jpg?s=612x612&w=0&k=20&c=XxCAWLfOicCFWfZz0tRv1qoDMZM7UdQlfLaMJT6GoS8="
        },
        {
          id: 2,
          title: "Bruschetta",
          description: "Bruschetta is a classic Italian appetizer of grilled bread rubbed with garlic, drizzled with olive oil, and typically topped with a fresh mixture of chopped tomatoes and basil. ",
          price: "175-400",
          image: "https://i.ytimg.com/vi/Sr-_N-lR19o/sddefault.jpg"
        }
      ]
    },
    {
      name: "Main Courses",
      items: [
        {
          id: 3,
          title: "Butter Chicken",
          description: "Butter chicken is a classic Indian dish featuring marinated chicken cooked in a rich, creamy, tomato and butter-based gravy. ",
          price: "250-500",
          image: "https://static.toiimg.com/photo/53205522.cms"
        },
        {
          id: 4,
          title: "Chicken Tikka Masala",
          description: "Chicken Tikka Masala is a popular dish of marinated, roasted chicken chunks in a spiced, creamy, orange-colored gravy. ",
          price: "250-700",
          image: "https://sukhis.com/app/uploads/2018/08/shutterstock_620407940_low.jpg"
        },
        {
          id: 5,
          title: "Chicken Biryani",
          description: "Chicken biryani is a flavorful, aromatic one-pot dish made by layering marinated chicken with basmati rice, herbs, and spices. ",
          price: "100-400",
          image: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/f594f4f63d3e00e93203f02d40e38d24"
        },
        {
          id: 6,
          title: "Vegetable biryani",
          description: "Vegetable biryani is an aromatic, flavorful rice dish made with basmati rice, a rich mix of vegetables, herbs, and exotic spices, often slow-cooked in layers. ",
          price: "150-350",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaeBlIywcv4RMaVlvzAk-ygkpjyiX0juwM6Q&s"
        }
      ]
    },
    {
      name: "Desserts",
      items: [
        {
          id: 7,
          title: "Tiramisu",
          description: "Tiramisu is a creamy Italian dessert made of coffee-soaked ladyfinger biscuits layered with a whipped mixture of mascarpone cheese, eggs, and sugar, then dusted with cocoa powder. ",
          price: "100-400",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsEqFKQkOllGCHi0KhUQ89vUpF1s-IHYMvOw&s"
        },
        {
          id: 8,
          title: "Chocolate Lava Cake",
          description: "A chocolate lava cake is a rich, individual-sized chocolate cake that is fully cooked on the outside with a warm, gooey, molten chocolate center.",
          price: "109",
          image: "https://cdn.dotpe.in/longtail/store-items/7935708/OqFxbh4i.jpeg"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our Menu
          </div>
          <div className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our carefully crafted dishes made with the finest ingredients
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {menuCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                {category.name}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item) => (
                  <MenuCard
                    key={item.id}
                    image={item.image}
                    title={item.title}
                    description={item.description}
                    price={item.price}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}