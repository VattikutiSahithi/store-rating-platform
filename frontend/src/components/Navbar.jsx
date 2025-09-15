import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={{ background: "#222", color: "#fff", padding: "10px" }}>
      <Link to="/dashboard" style={{ marginRight: "10px", color: "white" }}>Dashboard</Link>
      <Link to="/stores" style={{ marginRight: "10px", color: "white" }}>Stores</Link>
      {user && (
        <button onClick={logout} style={{ marginLeft: "20px" }}>Logout</button>
      )}
    </nav>
  );
}

export default Navbar;
