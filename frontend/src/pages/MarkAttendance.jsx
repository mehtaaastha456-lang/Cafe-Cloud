import Navbar from "../components/Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function MarkAttendance() {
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
      navigate("/");
    } catch (error) {
      alert(
        error.response?.data
          ?.message || "Failed"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-page">
        <div className="auth-card">
          <h1>Mark Attendance</h1>

          <h2>{staff?.name}</h2>
          <p>{staff?.role}</p>
          <p>ID: {staff?.staffId}</p>

          <button onClick={handleMark}>
            Mark Present
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default MarkAttendance;