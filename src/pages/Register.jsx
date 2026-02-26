import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: ""
  });

  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const generateOTP = () => {
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(randomOtp);
    alert("Your OTP is: " + randomOtp);
    setShowOtp(true);
  };

  const handleRegister = () => {
    const { email, password, role } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !password || !role) {
      alert("All fields required");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Invalid email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be 6+ characters");
      return;
    }

    if (otp !== generatedOtp) {
      alert("Invalid OTP");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find((u) => u.email === email);

    if (exists) {
      alert("Email already registered");
      return;
    }

    users.push({ email, password, role });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Register</h2>

      <input type="email" name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />

      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <br /><br />

      <select name="role" onChange={handleChange}>
        <option value="">Select Role</option>
        <option value="admin">Admin</option>
        <option value="student">Student</option>
      </select>

      <br /><br />

      {!showOtp && <button onClick={generateOTP}>Generate OTP</button>}

      {showOtp && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
          />
          <br /><br />
          <button onClick={handleRegister}>Register</button>
        </>
      )}
    </div>
  );
}

export default Register;