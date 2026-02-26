import { Link } from "react-router-dom";

function AdminDashboard() {
  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
  const applications = JSON.parse(localStorage.getItem("applications")) || [];
  const workHours = JSON.parse(localStorage.getItem("workHours")) || [];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <div style={statsContainer}>
        <div style={statCard}>
          <h3>Total Jobs</h3>
          <p>{jobs.length}</p>
        </div>

        <div style={statCard}>
          <h3>Total Applications</h3>
          <p>{applications.length}</p>
        </div>

        <div style={statCard}>
          <h3>Total Work Entries</h3>
          <p>{workHours.length}</p>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <Link to="/post-job" style={linkCard}>Post Job</Link>
        <Link to="/applications" style={linkCard}>View Applications</Link>
        <Link to="/work-hours" style={linkCard}>Track Work Hours</Link>
      </div>
    </div>
  );
}

const statsContainer = {
  display: "flex",
  gap: "20px",
  marginTop: "20px"
};

const statCard = {
  padding: "20px",
  background: "#3b82f6",
  color: "white",
  borderRadius: "8px",
  width: "200px"
};

const linkCard = {
  display: "inline-block",
  padding: "15px",
  marginRight: "15px",
  background: "#10b981",
  color: "white",
  textDecoration: "none",
  borderRadius: "6px"
};

export default AdminDashboard;