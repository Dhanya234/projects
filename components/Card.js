'use client';

export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg ${className}`}>
      {children}
    </div>
  );
}

export function MenuCard({ image, title, description, price }) {
  return (
    <Card>
      <div 
        className="w-full h-48 bg-cover bg-center" 
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xl font-semibold text-gray-900 dark:text-white">{title}</div>
          <div className="text-lg font-bold text-orange-600">₹{price}</div>
        </div>
        <div className="text-gray-600 dark:text-gray-300 mb-4">{description}</div>
        <div 
          className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg cursor-pointer text-center"
          onClick={() => alert(`Added ${title} to your order!`)}
        >
          Add to Order
        </div>
      </div>
    </Card>
  );
}