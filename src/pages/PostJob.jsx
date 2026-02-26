import { useState } from "react";

function PostJob() {
  const [title, setTitle] = useState("");

  const handlePost = () => {
    if (!title) return alert("Enter job title");

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.push({ id: Date.now(), title });
    localStorage.setItem("jobs", JSON.stringify(jobs));

    alert("Job Posted!");
    setTitle("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Post Job</h2>

      <input
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <button onClick={handlePost}>Post</button>
    </div>
  );
}

export default PostJob;