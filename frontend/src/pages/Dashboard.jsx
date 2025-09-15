import React from "react";
import { useAuth } from "../context/AuthContext"; // <-- use the hook
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";
import OwnerDashboard from "./OwnerDashboard";

const Dashboard = () => {
  const { user } = useAuth(); // get user from context

  if (!user) {
    return <p>Loading...</p>;
  }

  switch (user.role) {
    case "admin":
      return <AdminDashboard />;
    case "owner":
      return <OwnerDashboard />;
    case "user":
    default:
      return <UserDashboard />;
  }
};

export default Dashboard;
