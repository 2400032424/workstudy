function Jobs() {
  const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const applications = JSON.parse(localStorage.getItem("applications")) || [];

  const handleApply = (job) => {
    const alreadyApplied = applications.find(
      (app) => app.jobTitle === job.title && app.student === user.email
    );

    if (alreadyApplied) {
      alert("You already applied for this job!");
      return;
    }

    const updatedApplications = [
      ...applications,
      {
        jobTitle: job.title,
        student: user.email,
        status: "Pending"
      }
    ];

    localStorage.setItem("applications", JSON.stringify(updatedApplications));
    alert("Applied Successfully!");
  };

  return (
    <div style={container}>
      <h2>Available Jobs</h2>

      {jobs.length === 0 && <p>No Jobs Available</p>}

      {jobs.map((job) => (
        <div key={job.id} style={card}>
          <h4>{job.title}</h4>
          <button onClick={() => handleApply(job)}>Apply</button>
        </div>
      ))}
    </div>
  );
}

const container = { padding: "20px" };

const card = {
  border: "1px solid #ccc",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "8px",
  background: "#f8fafc"
};

export default Jobs;