import React, { useState } from "react";
import AdminNavbar from "../../components/admin/AdminNavbar";

const EditProducts: React.FC = () => {
  const [products, setProducts] = useState<string[]>(["Laptop", "Phone", "Shoes"]);
  const [newProduct, setNewProduct] = useState("");

  const addProduct = () => {
    if (newProduct.trim() !== "") {
      setProducts([...products, newProduct]);
      setNewProduct("");
    }
  };

  const removeProduct = (index: number) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-indigo-700 mb-4">Edit Products</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newProduct}
            onChange={(e) => setNewProduct(e.target.value)}
            placeholder="Enter product name"
            className="border p-2 rounded w-full"
          />
          <button
            onClick={addProduct}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {products.map((product, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-white p-2 rounded shadow"
            >
              {product}
              <button
                onClick={() => removeProduct(index)}
                className="bg-red-600 text-white px-2 py-1 rounded"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EditProducts;
