import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <h2>Work-Study System</h2>

      <div>
        {!user && (
          <>
            <Link style={styles.link} to="/">Login</Link>
            <Link style={styles.link} to="/register">Register</Link>
          </>
        )}

        {user && (
          <button style={styles.button} onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px",
    background: "#1e293b",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  link: {
    marginRight: "15px",
    color: "white",
    textDecoration: "none"
  },
  button: {
    padding: "6px 12px",
    background: "#ef4444",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Navbar;