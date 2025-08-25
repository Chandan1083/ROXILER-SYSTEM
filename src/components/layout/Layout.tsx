// src/components/layout/Layout.tsx
import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout: React.FC = () => {
  return (
    <div>
      {/* Navbar/Header */}
      <header className="p-4 flex justify-between items-center shadow">
        <Link to="/" className="text-xl font-bold">
          EcomStore
        </Link>

        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 rounded w-1/2"
        />

        <div>
          <Link to="/login" className="mr-4">
            Sign In
          </Link>
          <Link
            to="/register"
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Sign Up
          </Link>
        </div>
      </header>

      {/* Page Content */}
      <main className="p-6">
        <Outlet />   {/* ✅ VERY IMPORTANT: renders nested routes here */}
      </main>
    </div>
  );
};

export default Layout;
