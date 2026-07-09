import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [stats, setStats] = useState({
    revenue: 0,
    todayRevenue: 0,
    monthlyRevenue: 0,
    yearlyRevenue: 0,
    pendingOrders: 0,
    confirmedBookings: 0,
    customers: 0,
    presentCount: 0,
    lateCount: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard/stats"
      );

      setStats(res.data.stats);
    } catch (error) {
      console.log(error);
    }
  };

  const downloadReport = () => {
    window.open(
      "http://localhost:5000/api/report/revenue",
      "_blank"
    );
  };

  const cards = [
    {
      title: "Today's Revenue",
      value: `₹${stats.todayRevenue}`,
    },
    {
      title: "Monthly Revenue",
      value: `₹${stats.monthlyRevenue}`,
    },
    {
      title: "Yearly Revenue",
      value: `₹${stats.yearlyRevenue}`,
    },
    {
      title: "Happy Customers",
      value: stats.customers,
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
    },
    {
      title: "Confirmed Bookings",
      value: stats.confirmedBookings,
    },
  ];

  const staff = [
    `Present Staff: ${stats.presentCount}`,
    `Late Staff: ${stats.lateCount}`,
  ];

  const activity = [
    "✔ Orders are live",
    "✔ Bookings are active",
    "✔ Staff attendance tracking active",
    "✔ Payment system active",
  ];

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
        background: "#0d0d0d",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          color: "#d4af37",
          marginBottom: "35px",
        }}
      >
        Cafe Cloud Admin Dashboard
      </h1>

      <div style={cardStyle}>
        <h2
          style={{
            color: "#d4af37",
            marginBottom: "10px",
          }}
        >
          Atharv Wakodkar
        </h2>

        <p>Founder & Owner</p>
        <p>Cafe Cloud Premium Lounge</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3,1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {cards.map((item, index) => (
          <div
            key={index}
            style={smallCard}
          >
            <h3>{item.title}</h3>

            <h2
              style={{
                color: "#d4af37",
                marginTop: "10px",
              }}
            >
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "35px",
          flexWrap: "wrap",
        }}
      >
        <Link
          to="/orders"
          style={btnStyle}
        >
          Manage Orders
        </Link>

        <Link
          to="/bookings"
          style={btnStyle}
        >
          Manage Bookings
        </Link>

        <Link
          to="/attendance"
          style={btnStyle}
        >
          Staff Attendance
        </Link>

        <button
          onClick={downloadReport}
          style={{
            ...btnStyle,
            border: "none",
            cursor: "pointer",
          }}
        >
          Download Revenue PDF
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "25px",
          marginTop: "40px",
        }}
      >
        <div style={cardStyle}>
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "18px",
            }}
          >
            Staff Summary
          </h2>

          {staff.map((item, index) => (
            <p
              key={index}
              style={{
                marginBottom: "10px",
              }}
            >
              {item}
            </p>
          ))}
        </div>

        <div style={cardStyle}>
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "18px",
            }}
          >
            System Status
          </h2>

          {activity.map(
            (item, index) => (
              <p
                key={index}
                style={{
                  marginBottom:
                    "10px",
                }}
              >
                {item}
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#171717",
  padding: "30px",
  borderRadius: "22px",
};

const smallCard = {
  background: "#171717",
  padding: "25px",
  borderRadius: "22px",
};

const btnStyle = {
  display: "inline-block",
  padding: "15px 28px",
  borderRadius: "30px",
  background:
    "linear-gradient(135deg,#d4af37,#b8860b)",
  color: "black",
  textDecoration: "none",
  fontWeight: "700",
};

export default Dashboard;