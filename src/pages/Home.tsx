import React from "react";
import { Search, Shield, Truck, Headphones, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import neckbandImage from '../images/oneplus neckband z3.jpg';
import bulbImage from '../images/Smart LED Light Bulb.jpeg';
import tshirtImage from '../images/white-cotton-t-shirt.jpg';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Navbar */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white font-bold px-3 py-2 rounded-lg">
            📦
          </div>
          <h1 className="text-xl font-bold text-gray-800">EcomStore</h1>
        </div>

        {/* Search */}
        <div className="flex items-center border rounded-lg px-3 w-1/2">
          <Search className="text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-2 py-2 focus:outline-none"
          />
        </div>

        <div className="space-x-3">
          <button
            onClick={() => navigate("/login")}
            className="text-gray-700 font-medium"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate("/Register")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-20">
        <h2 className="text-4xl font-bold mb-4">Welcome to EcomStore</h2>
        <p className="text-lg mb-6">
          Discover amazing products at unbeatable prices
        </p>
        <button
          onClick={() => navigate("/categories")}
          className="bg-white text-blue-600 px-6 py-3 rounded-lg shadow-md font-semibold hover:bg-gray-100"
        >
          Shop Now
        </button>
      </section>

      {/* Features */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center py-12 px-6">
        <div className="flex flex-col items-center">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Zap className="text-blue-600" size={28} />
          </div>
          <h4 className="font-semibold">Fast Delivery</h4>
          <p className="text-sm text-gray-600">
            Quick and reliable delivery to your doorstep
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Shield className="text-blue-600" size={28} />
          </div>
          <h4 className="font-semibold">Secure Payments</h4>
          <p className="text-sm text-gray-600">
            Your transactions are safe and secure
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Truck className="text-blue-600" size={28} />
          </div>
          <h4 className="font-semibold">Free Shipping</h4>
          <p className="text-sm text-gray-600">Free shipping on orders over $50</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <Headphones className="text-blue-600" size={28} />
          </div>
          <h4 className="font-semibold">24/7 Support</h4>
          <p className="text-sm text-gray-600">
            Round-the-clock customer support
          </p>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-12 px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow-md p-4">
          <img src={neckbandImage} alt="headphones" className="rounded-md mb-4" />
          <h4 className="font-semibold">oneplus neckband z3 </h4>
          <p className="text-sm text-gray-500">Electronics</p>
          <p className="text-sm text-gray-600 mb-2">
            High-quality wireless headphones with noise cancellation
          </p>
          <p className="text-yellow-500">⭐⭐⭐⭐ 4.5 (128 reviews)</p>
          <p className="font-bold text-lg mt-2">$99.99</p>
          <p className="text-sm text-gray-500">50 in stock</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <img
            src={tshirtImage}
            alt="tshirt"
            className="rounded-md mb-4"
          />
          <h4 className="font-semibold">Classic Cotton T-Shirt</h4>
          <p className="text-sm text-gray-500">Clothing</p>
          <p className="text-sm text-gray-600 mb-2">
            Comfortable 100% cotton t-shirt in various colors
          </p>
          <p className="text-yellow-500">⭐⭐⭐⭐ 4.2 (67 reviews)</p>
          <p className="font-bold text-lg mt-2">$24.99</p>
          <p className="text-sm text-gray-500">100 in stock</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <img
            src={bulbImage}
            alt="lightbulb"
            className="rounded-md mb-4"
          />
          <h4 className="font-semibold">Smart LED Light Bulb</h4>
          <p className="text-sm text-gray-500">Home & Garden</p>
          <p className="text-sm text-gray-600 mb-2">
            Wi-Fi-enabled smart bulb with color changing capabilities
          </p>
          <p className="text-yellow-500">⭐⭐⭐⭐ 4.7 (94 reviews)</p>
          <p className="font-bold text-lg mt-2">$19.99</p>
          <p className="text-sm text-gray-500">75 in stock</p>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-900 text-white text-center py-12 px-6">
        <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
        <p className="mb-6">
          Subscribe to our newsletter for the latest deals and updates
        </p>
        <div className="flex justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-l-lg focus:outline-none text-gray-900"
          />
          <button className="bg-blue-600 px-6 rounded-r-lg hover:bg-blue-700">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;