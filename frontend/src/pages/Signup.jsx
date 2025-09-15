import React, { useState } from "react";
import { signupUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // send the selected role instead of hardcoded "user"
      await signupUser({ name, email, address, password, role });
      alert("Signup successful, please login!");
      navigate("/");
    } catch (error) {
      console.log(error); // for debugging
      alert("Signup failed: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">Normal User</option>
          <option value="owner">Store Owner</option>
          <option value="admin">System Administrator</option>
        </select><br /><br />
        <button type="submit">Signup</button>
      </form>
      <p>Already registered? <Link to="/">Login</Link></p>
    </div>
  );
}

export default Signup;
