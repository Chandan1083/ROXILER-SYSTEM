// src/pages/Home.tsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authUser");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Navbar (only this changes before/after login) */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-green-600">E-Commerce</h1>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-green-600">Home</Link>
          <Link to="/categories" className="text-gray-700 hover:text-green-600">Categories</Link>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-800 flex items-center gap-2">
                👤 {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-green-600">Login</Link>
              <Link to="/register" className="text-gray-700 hover:text-green-600">Signup</Link>
            </>
          )}
        </div>
      </nav>

      {/* ✅ Old Hero Section (same as before) */}
      <main className="flex-1 flex flex-col items-center justify-center bg-gray-50 text-center p-10">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Welcome {user ? user.name : "to Our Store"} 🎉
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest electronics and exclusive deals just for you.
        </p>

        <button
          onClick={() => navigate("/categories")}
          className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-600 transition"
        >
          View All Products
        </button> 
      </main>
    </div>
  );
};

export default Home;
