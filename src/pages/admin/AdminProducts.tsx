import React from "react";

const AdminProducts: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Products</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2 border">1</td>
            <td className="p-2 border">Laptop</td>
            <td className="p-2 border">$1200</td>
            <td className="p-2 border">
              <button className="bg-blue-500 text-white px-2 py-1 rounded">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AdminProducts;
