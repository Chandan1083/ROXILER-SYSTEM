import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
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
  );
};

export default Navbar;
