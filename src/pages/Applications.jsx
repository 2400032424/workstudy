import { useState } from "react";

function Applications() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const [applications, setApplications] = useState(
    JSON.parse(localStorage.getItem("applications")) || []
  );

  const handleStatusChange = (index, newStatus) => {
    const updatedApps = [...applications];
    updatedApps[index].status = newStatus;
    setApplications(updatedApps);
    localStorage.setItem("applications", JSON.stringify(updatedApps));
  };

  if (!user) {
    return <h3>Please login</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Applications</h2>

      {applications.length === 0 && <p>No Applications Found</p>}

      {applications.map((app, index) => {
        // STUDENT VIEW
        if (user.role === "student" && app.student !== user.email) {
          return null;
        }

        return (
          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <p><strong>Job:</strong> {app.jobTitle}</p>
            <p><strong>Student:</strong> {app.student}</p>
            <p><strong>Status:</strong> {app.status}</p>

            {/* ADMIN CONTROLS */}
            {user.role === "admin" && (
              <div>
                <button
                  onClick={() => handleStatusChange(index, "Approved")}
                  style={{ marginRight: "10px" }}
                >
                  Approve
                </button>

                <button
                  onClick={() => handleStatusChange(index, "Rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Applications;