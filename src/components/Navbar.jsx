import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#222", color: "white" }}>
      <h2>Work-Study System</h2>
      <div>
        <Link to="/" style={{ marginRight: "10px", color: "white" }}>Login</Link>
        <Link to="/register" style={{ color: "white" }}>Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;