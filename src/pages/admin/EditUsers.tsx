import React, { useState } from "react";
import AdminNavbar from "../../components/admin/AdminNavbar";

const EditUsers: React.FC = () => {
  const [users, setUsers] = useState<string[]>(["John", "Alice", "Mark"]);
  const [newUser, setNewUser] = useState("");

  const addUser = () => {
    if (newUser.trim() !== "") {
      setUsers([...users, newUser]);
      setNewUser("");
    }
  };

  const removeUser = (index: number) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-indigo-700 mb-4">Edit Users</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newUser}
            onChange={(e) => setNewUser(e.target.value)}
            placeholder="Enter user name"
            className="border p-2 rounded w-full"
          />
          <button
            onClick={addUser}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {users.map((user, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-white p-2 rounded shadow"
            >
              {user}
              <button
                onClick={() => removeUser(index)}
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

export default EditUsers;
