'use client';

export default function About() {
  const team = [
    {
      name: "Chef Sanjeev Kapoor",
      role: "Executive Chef",
      image: "https://www.foodiva.net/wp-content/uploads/2012/06/1.-Chef-Sanjeev-Kapoor.jpg",
      description: "Sanjeev Kapoor is a pioneering Indian celebrity chef and entrepreneur who revolutionized Indian home cooking through his simple, accessible recipes and his record-breaking television show Khana Khazana, making the culinary profession a respected career in the country."
    },
    {
      name: "Pooja Dhingra",
      role: "Pastry Chef",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmrVOg1NfJtt12ofQHc4qazIKyf-X-rwpl6T8VoRXJO3p47wNvV4PLoGMGDoIUNUvW_Jo&usqp=CAU",
      description: "Pooja Dhingra is the highly acclaimed Macaron Queen of India who pioneered modern French-style patisserie in the country and built the successful pan-India Le15 Patisserie brand."
    },
    {
      name: "Kamal Malik",
      role: "Sommelier",
      image: "https://www.indianwineacademy.com/articles/wp-content/uploads/2024/09/Kamal-Mallik.fw_.png",
      description: "Kamal Malik is India's first and only Master Sommelier, a title that represents the pinnacle of wine and spirit service qualifications in the world."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="relative py-24 bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?cs=srgb&dl=pexels-pixabay-262978.jpg&fm=jpg')"
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <div className="text-5xl font-bold mb-6">About Restan Bistro</div>
          <div className="text-xl leading-relaxed">
            A culinary journey that began with passion and continues with excellence
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 pr-8">
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Story</div>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <div>
                  Founded in 2020 by culinary enthusiasts, Restan Bistro emerged from a simple 
                  vision: to create extraordinary dining experiences that celebrate both tradition 
                  and innovation.
                </div>
                <div>
                  Our journey began in a small kitchen where our founders experimented with 
                  flavors, techniques, and presentations. Today, we've grown into a premier 
                  dining destination while maintaining our commitment to quality and creativity.
                </div>
                <div>
                  Every dish tells a story, every ingredient is carefully selected, and every 
                  meal is crafted with passion. We believe that great food brings people together 
                  and creates lasting memories.
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div 
                className="rounded-lg shadow-lg w-full h-96 bg-cover bg-center"
                style={{ backgroundImage: "url('https://img.freepik.com/free-photo/woman-chef-cooking-vegetables-pan_1303-22287.jpg?semt=ais_hybrid&w=740&q=80')" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Meet Our Team</div>
            <div className="text-xl text-gray-600 dark:text-gray-300">
              The talented individuals behind your exceptional dining experience
            </div>
          </div>
          
          <div className="flex flex-wrap">
            {team.map((member, index) => (
              <div key={index} className="w-full md:w-1/3 p-4">
                <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
                  <div 
                    className="w-full h-64 bg-cover bg-center"
                    style={{ backgroundImage: `url(${member.image})` }}
                  />
                  <div className="p-6">
                    <div className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {member.name}
                    </div>
                    <div className="text-orange-600 dark:text-orange-400 font-medium mb-3">
                      {member.role}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300">
                      {member.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}