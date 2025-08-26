import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Dummy data
const initialProducts = [
  { id: 1, name: "Product A", price: 500 },
  { id: 2, name: "Product B", price: 1000 },
  { id: 3, name: "Product C", price: 750 },
];

const initialRatings = [
  { id: 1, product: "Product A", rating: 4.2 },
  { id: 2, product: "Product B", rating: 3.8 },
  { id: 3, product: "Product C", rating: 4.5 },
];

// Add Product Page
const AddProductPage = ({ addProduct }: { addProduct: (product: any) => void }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (name && price) {
      addProduct({ id: Date.now(), name, price: Number(price) });
      setName("");
      setPrice("");
      alert("Product added successfully!");
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Add Product</h2>
      <input
        type="text"
        placeholder="Product Name"
        className="border p-2 rounded w-full mb-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        className="border p-2 rounded w-full mb-2"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button
        onClick={handleAdd}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Add Product
      </button>
    </div>
  );
};

// Remove Product Page
const RemoveProductPage = ({
  products,
  removeProduct,
}: {
  products: any[];
  removeProduct: (id: number) => void;
}) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Remove Product</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id} className="flex justify-between items-center mb-2">
            <span>{product.name} - ₹{product.price}</span>
            <button
              onClick={() => removeProduct(product.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Check Ratings Page
const CheckRatingsPage = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Product Ratings</h2>
      <table className="min-w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 border">Product</th>
            <th className="py-2 px-4 border">Rating</th>
          </tr>
        </thead>
        <tbody>
          {initialRatings.map((item) => (
            <tr key={item.id}>
              <td className="py-2 px-4 border">{item.product}</td>
              <td className="py-2 px-4 border">{item.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Dashboard Home (Summary & Chart)
const DashboardHome = ({ products }: { products: any[] }) => {
  const salesData = [
    { name: "Jan", sales: 400 },
    { name: "Feb", sales: 300 },
    { name: "Mar", sales: 600 },
    { name: "Apr", sales: 500 },
    { name: "May", sales: 800 },
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold">Total Sales</h2>
          <p className="text-3xl font-bold text-green-600">₹1,20,000</p>
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold">Products Listed</h2>
          <p className="text-3xl font-bold text-indigo-600">{products.length}</p>
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-lg font-semibold">Pending Orders</h2>
          <p className="text-3xl font-bold text-yellow-600">18</p>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Monthly Sales</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#22c55e" barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

// Store Dashboard
const StoreDashboard: React.FC = () => {
  const [products, setProducts] = useState(initialProducts);
  const navigate = useNavigate();

  const handleSignOut = () => {
    navigate("/login");
  };

  const addProduct = (product: any) => {
    setProducts([...products, product]);
  };

  const removeProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-green-700 text-white flex justify-between items-center p-4 shadow-md">
        <h1 className="text-2xl font-bold">Store Dashboard</h1>
        <div className="flex gap-4 items-center">
          <Link to="check-ratings" className="hover:underline">Check Ratings</Link>
          <Link to="add-product" className="hover:underline">Add Product</Link>
          <Link to="remove-product" className="hover:underline">Remove Product</Link>
          <button
            onClick={handleSignOut}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Nested Routes */}
      <div className="p-6">
        <Routes>
          <Route path="/" element={<DashboardHome products={products} />} />
          <Route path="add-product" element={<AddProductPage addProduct={addProduct} />} />
          <Route path="remove-product" element={<RemoveProductPage products={products} removeProduct={removeProduct} />} />
          <Route path="check-ratings" element={<CheckRatingsPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default StoreDashboard;
