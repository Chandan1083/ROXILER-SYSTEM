import React from "react";

const StoreOrders: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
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
            <td className="p-2 border">2001</td>
            <td className="p-2 border">Alice</td>
            <td className="p-2 border">$120</td>
            <td className="p-2 border text-yellow-600">Pending</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default StoreOrders;
