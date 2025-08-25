import React from "react";
import Navbar from "../components/Navbar";

const Dashboard: React.FC = () => {
  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold">Welcome to EcomStore</h1>
        <p className="mt-2 text-gray-600">
          Discover amazing products at unbeatable prices
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
