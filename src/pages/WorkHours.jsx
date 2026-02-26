import { useState } from "react";

function WorkHours() {
  const [hours, setHours] = useState("");
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleAdd = () => {
    const work = JSON.parse(localStorage.getItem("workHours")) || [];
    work.push({ student: user.email, hours });
    localStorage.setItem("workHours", JSON.stringify(work));
    alert("Work hours added!");
    setHours("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Work Hours</h2>

      <input
        type="number"
        placeholder="Hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />
      <br /><br />

      <button onClick={handleAdd}>Submit</button>
    </div>
  );
}

export default WorkHours;