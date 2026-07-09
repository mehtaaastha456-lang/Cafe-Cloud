import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function StaffLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      staffId: "",
      pin: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/staff/login",
        formData
      );

      localStorage.setItem(
        "staff",
        JSON.stringify(res.data.staff)
      );

      alert(res.data.message);

      navigate("/staff-portal");
    } catch (error) {
      alert(
        error.response?.data
          ?.message || "Login failed"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-page">
        <form
          className="auth-card"
          onSubmit={handleLogin}
        >
          <h1>Staff Login</h1>

          <input
            type="text"
            name="staffId"
            placeholder="Staff ID"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="pin"
            placeholder="4 Digit PIN"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default StaffLogin;