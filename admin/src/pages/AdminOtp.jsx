import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminOtp() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");

  const email = localStorage.getItem("adminEmail");

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/verify-otp",
        {
          email,
          otp,
        }
      );

      localStorage.setItem(
        "adminToken",
        res.data.token
      );

      alert(res.data.message);
      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "OTP verification failed"
      );
    }
  };

  return (
    <div className="admin-page">
      <form className="admin-card" onSubmit={handleVerify}>
        <h1>Verify OTP</h1>

        <input
          type="text"
          placeholder="Enter 6 digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit">
          Verify OTP
        </button>
      </form>
    </div>
  );
}

export default AdminOtp;