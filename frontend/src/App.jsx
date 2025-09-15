import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard"; // (you can keep this if it's a general dashboard)
import StoreList from "./pages/StoreList";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";

// role-specific dashboards
import AdminDashboard from "./pages/AdminDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import UserDashboard from "./pages/UserDashboard";

function App() {
  const { user } = useAuth();

  return (
    <div>
      {user && <Navbar />}
      <Routes>
        {/* Public routes */}
        <Route
          path="/"
          element={!user ? <Login /> : <Navigate to={`/${user.role}-dashboard`} />}
        />
        <Route path="/signup" element={<Signup />} />

        {/* Role-based dashboards */}
        <Route
          path="/admin-dashboard"
          element={
            user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />
          }
        />
        <Route
          path="/owner-dashboard"
          element={
            user?.role === "owner" ? <OwnerDashboard /> : <Navigate to="/" />
          }
        />
        <Route
          path="/user-dashboard"
          element={
            user?.role === "user" ? <UserDashboard /> : <Navigate to="/" />
          }
        />

        {/* Optional: generic dashboard if you still want it */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/" />}
        />

        {/* Store list (can be public or protected depending on your needs) */}
        <Route path="/stores" element={<StoreList />} />
      </Routes>
    </div>
  );
}

export default App;
