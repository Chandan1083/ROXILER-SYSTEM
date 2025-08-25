import React, { useState } from "react";
import AdminNavbar from "../../components/admin/AdminNavbar";

const EditStores: React.FC = () => {
  const [stores, setStores] = useState<string[]>(["Store A", "Store B", "Store C"]);
  const [newStore, setNewStore] = useState("");

  const addStore = () => {
    if (newStore.trim() !== "") {
      setStores([...stores, newStore]);
      setNewStore("");
    }
  };

  const removeStore = (index: number) => {
    setStores(stores.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-indigo-700 mb-4">Edit Stores</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newStore}
            onChange={(e) => setNewStore(e.target.value)}
            placeholder="Enter store name"
            className="border p-2 rounded w-full"
          />
          <button
            onClick={addStore}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {stores.map((store, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-white p-2 rounded shadow"
            >
              {store}
              <button
                onClick={() => removeStore(index)}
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

export default EditStores;
