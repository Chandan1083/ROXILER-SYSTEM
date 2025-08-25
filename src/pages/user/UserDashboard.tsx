// src/pages/user/UserDashboard.tsx
import React, { useState } from "react";

const sampleProducts = [
  { id: 1, name: "Laptop", description: "High performance laptop" },
  { id: 2, name: "Headphones", description: "Noise cancelling headphones" },
  { id: 3, name: "Smartphone", description: "Latest model smartphone" },
];

const UserDashboard: React.FC = () => {
  const [ratings, setRatings] = useState<{ [key: number]: number }>({});

  const handleRating = (productId: number, rating: number) => {
    setRatings((prev) => ({ ...prev, [productId]: rating }));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">User Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4 border"
          >
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-4">{product.description}</p>

            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(product.id, star)}
                  className={`text-2xl ${
                    ratings[product.id] && ratings[product.id] >= star
                      ? "text-yellow-500"
                      : "text-gray-400"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>

            {ratings[product.id] && (
              <p className="mt-2 text-sm text-green-600">
                You rated: {ratings[product.id]} ★
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
