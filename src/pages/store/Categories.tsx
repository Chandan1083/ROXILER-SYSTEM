import React from "react";

const Categories: React.FC = () => {
  const products = [
    { id: 1, name: "Smartphone", price: "$699" },
    { id: 2, name: "Laptop", price: "$999" },
    { id: 3, name: "Tablet", price: "$399" },
    { id: 4, name: "Smartwatch", price: "$199" },
    { id: 5, name: "Wireless Earbuds", price: "$149" },
    { id: 6, name: "Bluetooth Speaker", price: "$89" },
    { id: 7, name: "Gaming Console", price: "$499" },
    { id: 8, name: "4K TV", price: "$799" },
    { id: 9, name: "Monitor", price: "$249" },
    { id: 10, name: "Keyboard", price: "$59" },
    { id: 11, name: "Mouse", price: "$39" },
    { id: 12, name: "Headphones", price: "$129" },
    { id: 13, name: "Camera", price: "$549" },
    { id: 14, name: "Drone", price: "$699" },
    { id: 15, name: "VR Headset", price: "$399" },
    { id: 16, name: "Smart Home Hub", price: "$149" },
    { id: 17, name: "Projector", price: "$349" },
    { id: 18, name: "External Hard Drive", price: "$99" },
    { id: 19, name: "Power Bank", price: "$49" },
    { id: 20, name: "Wi-Fi Router", price: "$129" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        All Products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="h-40 bg-gray-200 flex items-center justify-center rounded mb-4">
              <span className="text-gray-500">Image</span>
            </div>
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-600">{product.price}</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
