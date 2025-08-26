import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";

const AdminNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    // Clear auth token if using localStorage/session
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* ✅ Brand Name linked to Home */}
        <Link to="/" className="text-xl font-bold hover:text-gray-200">
          EcomStore
        </Link>

        {/* Menu Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md hover:bg-indigo-600 focus:outline-none"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="bg-indigo-600 text-white px-4 py-2 space-y-2">
          <Link
            to="/admin/edit-users"
            className="block hover:bg-indigo-500 p-2 rounded"
          >
            Edit Users
          </Link>
          <Link
            to="/admin/edit-products"
            className="block hover:bg-indigo-500 p-2 rounded"
          >
            Edit Products
          </Link>
          <Link
            to="/admin/edit-stores"
            className="block hover:bg-indigo-500 p-2 rounded"
          >
            Edit Stores
          </Link>
          <button
            onClick={handleSignOut}
            className="w-full text-left hover:bg-red-500 p-2 rounded"
          >
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
};

export default AdminNavbar;
