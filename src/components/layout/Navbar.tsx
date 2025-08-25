import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // adjust path

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Left Side */}
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-xl font-bold">
            MyApp
          </Link>
          <Link to="/">Home</Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-6">
          {!user ? (
            // If not logged in → show Login & Register
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            // If logged in → show Profile & Cart
            <>
              <span className="font-medium">
                Hi, {user.firstName} {user.lastName}
              </span>
              <Link to="/cart">Cart</Link>
              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
