import React from "react";

const StoreProducts: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Products</h1>
      <button className="bg-green-600 text-white px-4 py-2 rounded mb-4">+ Add Product</button>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Stock</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2 border">10</td>
            <td className="p-2 border">Mobile</td>
            <td className="p-2 border">$800</td>
            <td className="p-2 border">50</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default StoreProducts;
