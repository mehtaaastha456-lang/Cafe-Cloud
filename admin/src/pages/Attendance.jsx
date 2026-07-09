import { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {
  const [records, setRecords] =
    useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/staff/all"
      );

      setRecords(
        res.data.attendance || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  const statusColor = (status) => {
    if (status === "Present")
      return "#4caf50";
    if (status === "Late")
      return "#ff9800";
    return "#f44336";
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#0d0d0d",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1
        style={{
          color: "#d4af37",
          marginBottom: "30px",
        }}
      >
        Staff Attendance
      </h1>

      {records.length === 0 ? (
        <h2>No Attendance Yet</h2>
      ) : (
        records.map((item) => (
          <div
            key={item._id}
            style={{
              background: "#171717",
              padding: "22px",
              borderRadius: "16px",
              marginBottom: "18px",
            }}
          >
            <h3>
              {item.name} (
              {item.staffId})
            </h3>

            <p>Role: {item.role}</p>
            <p>Date: {item.date}</p>
            <p>
              Punch In: {item.punchIn}
            </p>

            <p
              style={{
                color: statusColor(
                  item.attendanceStatus
                ),
                fontWeight: "700",
              }}
            >
              {item.attendanceStatus}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Attendance;