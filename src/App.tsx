import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Categories from "./pages/store/Categories";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import EditUsers from "./pages/admin/EditUsers";
import EditProducts from "./pages/admin/EditProducts";
import EditStores from "./pages/admin/EditStores";

// Store
import StoreDashboard from "./pages/store/StoreDashboard";

// User
import UserDashboard from "./pages/user/UserDashboard";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User */}
        <Route path="/user/dashboard" element={<UserDashboard />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/edit-users" element={<EditUsers />} />
        <Route path="/admin/edit-products" element={<EditProducts />} />
        <Route path="/admin/edit-stores" element={<EditStores />} />

        {/* Store - only main dashboard route */}
        <Route path="/store/dashboard/*" element={<StoreDashboard />} />
      </Routes>
      <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/categories" element={<Categories />} />
    </Routes>

    </BrowserRouter>
  );
};

export default App;
