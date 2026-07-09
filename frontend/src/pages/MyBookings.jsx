import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import Footer from "../components/Footer";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      if (!user) return;

      const res = await axios.get(
        `http://localhost:5000/api/bookings/user/${user._id}`
      );

      setBookings(res.data.bookings || []);
    } catch (error) {
      console.log(error);
    }
  };

  const statusColor = (status) => {
    if (status === "Confirmed") return "#4caf50";
    if (status === "Completed") return "#2196f3";
    if (status === "Cancelled") return "#f44336";
    return "#ff9800";
  };

  return (
    <>
      <Navbar />

      <div className="orders-page">
        <h1>My Bookings</h1>

        {bookings.length === 0 ? (
          <h2 style={{ textAlign: "center" }}>
            No Bookings Yet
          </h2>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking._id}
              className="order-card"
            >
              <h3>{booking.packageType}</h3>

              <p>
                Date: {booking.bookingDate}
              </p>

              <p>
                Time: {booking.bookingTime}
              </p>

              <p>
                Guests: {booking.guests}
              </p>

              <p>
                Note:{" "}
                {booking.specialNote || "No note"}
              </p>

              <p
                style={{
                  marginTop: "20px",
                  fontWeight: "700",
                  color: statusColor(
                    booking.status
                  ),
                }}
              >
                Status: {booking.status}
              </p>
            </div>
          ))
        )}
      </div>
      <Footer />
    </>
  );
}

export default MyBookings;