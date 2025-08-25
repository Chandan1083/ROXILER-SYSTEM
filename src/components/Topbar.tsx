// src/layout/Topbar.tsx
import { useState } from "react";
import { ShoppingCart, User, LogOut, Heart, Package, UserCircle } from "lucide-react";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex justify-between items-center bg-white shadow-md px-6 py-3">
      {/* Brand */}
      <div className="text-xl font-bold text-green-600">ShopHub</div>

      {/* Search */}
      <div className="flex-1 mx-6">
        <input
          type="text"
          placeholder="Search for items..."
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Cart + User */}
      <div className="flex items-center gap-6 relative">
        {/* Cart */}
        <button className="relative">
          <ShoppingCart className="w-6 h-6 text-gray-700" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <User className="w-6 h-6 text-gray-700" />
            <span className="font-medium">John Doe</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
              <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                <Package className="w-4 h-4" /> Orders
              </a>
              <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                <Heart className="w-4 h-4" /> Favorites
              </a>
              <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                <UserCircle className="w-4 h-4" /> Account
              </a>
              <hr />
              <a href="#" className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100">
                <LogOut className="w-4 h-4" /> Logout
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
