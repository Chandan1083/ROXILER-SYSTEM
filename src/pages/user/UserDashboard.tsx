// src/pages/user/UserDashboard.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const sampleProducts = [
  { id: 1, name: "Laptop", description: "High performance laptop", image: "https://picsum.photos/300/200?random=1" },
  { id: 2, name: "Headphones", description: "Noise cancelling headphones", image: "https://picsum.photos/300/200?random=2" },
  { id: 3, name: "Smartphone", description: "Latest model smartphone", image: "https://picsum.photos/300/200?random=3" },
  { id: 4, name: "Smartwatch", description: "Track fitness and notifications", image: "https://picsum.photos/300/200?random=4" },
  { id: 5, name: "Camera", description: "Capture memories in 4K", image: "https://picsum.photos/300/200?random=5" },
  { id: 6, name: "Gaming Console", description: "Next-gen console with 8K support", image: "https://picsum.photos/300/200?random=6" },
];

const UserDashboard: React.FC = () => {
  const [ratings, setRatings] = useState<{ [key: number]: number }>({});
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleRating = (productId: number, rating: number) => {
    setRatings((prev) => ({ ...prev, [productId]: rating }));
  };

  const handleLogout = () => {
    // clear auth token, redirect to login
    console.log("Logging out...");
    navigate("/login");
  };

  const handleHome = () => {
    navigate("/"); // ✅ navigate back to homepage
  };

  const filteredProducts = sampleProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">User Dashboard</h1>
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-1 rounded-md"
          />
          <button
            onClick={handleHome}
            className="bg-blue-500 text-white px-4 py-1 rounded-md"
          >
            Home
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded-md"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Products */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-md rounded-lg p-4 border"
              >
                {/* Product Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />

                {/* Product Info */}
                <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                <p className="text-gray-600 mb-4">{product.description}</p>

                {/* Rating */}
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
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-3">
              No products found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
