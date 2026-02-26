import { Link } from "react-router-dom";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const applications = JSON.parse(localStorage.getItem("applications")) || [];
  const workHours = JSON.parse(localStorage.getItem("workHours")) || [];

  const myApplications = applications.filter(
    (app) => app.student === user.email
  );

  const myWorkHours = workHours.filter(
    (work) => work.student === user.email
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Dashboard</h2>

      <div style={statsContainer}>
        <div style={statCard}>
          <h3>My Applications</h3>
          <p>{myApplications.length}</p>
        </div>

        <div style={statCard}>
          <h3>My Work Entries</h3>
          <p>{myWorkHours.length}</p>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <Link to="/jobs" style={linkCard}>View Jobs</Link>
        <Link to="/applications" style={linkCard}>My Applications</Link>
        <Link to="/work-hours" style={linkCard}>Add Work Hours</Link>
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
  background: "#6366f1",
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

export default StudentDashboard;