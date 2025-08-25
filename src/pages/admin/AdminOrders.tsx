import React from "react";

const AdminOrders: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Orders</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Order ID</th>
            <th className="p-2 border">Customer</th>
            <th className="p-2 border">Total</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2 border">1001</td>
            <td className="p-2 border">John Doe</td>
            <td className="p-2 border">$450</td>
            <td className="p-2 border text-green-600">Delivered</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;
