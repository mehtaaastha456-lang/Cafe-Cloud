import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Footer from "../components/Footer";

function StaffPortal() {
  const navigate = useNavigate();

  const staff = JSON.parse(
    localStorage.getItem("staff") ||
      "null"
  );

  const handleMark = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/staff/mark",
        {
          staffId: staff.staffId,
          name: staff.name,
          role: staff.role,
        }
      );

      alert(res.data.message);
    } catch (error) {
      alert(
        error.response?.data
          ?.message || "Failed"
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("staff");
    navigate("/staff-login");
  };

  if (!staff) {
    navigate("/staff-login");
    return null;
  }

  return (
    <>
      <Navbar />

      <div className="auth-page">
        <div className="auth-card">
          <h1>Staff Portal</h1>

          <h2>{staff.name}</h2>
          <p>Role: {staff.role}</p>
          <p>ID: {staff.staffId}</p>

          <button
            onClick={handleMark}
            style={{
              marginTop: "20px",
            }}
          >
            Mark Attendance
          </button>

          <button
            onClick={handleLogout}
            style={{
              marginTop: "12px",
              background: "#333",
            }}
          >
            Logout
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default StaffPortal;