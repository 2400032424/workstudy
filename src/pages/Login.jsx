import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (role === "admin") {
      navigate("/admin");
    } else if (role === "student") {
      navigate("/student");
    } else {
      alert("Select Role");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="admin">Admin</option>
        <option value="student">Student</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;