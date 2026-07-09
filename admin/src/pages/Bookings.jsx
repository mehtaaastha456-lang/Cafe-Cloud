import { useEffect, useState } from "react";
import axios from "axios";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/bookings/all"
      );

      setBookings(res.data.bookings || []);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/bookings/update/${id}`,
        { status }
      );

      fetchBookings();
    } catch (error) {
      console.log(error);
    }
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
        Manage Bookings
      </h1>

      {bookings.length === 0 ? (
        <h2>No Bookings Yet</h2>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking._id}
            style={{
              background: "#171717",
              padding: "25px",
              borderRadius: "16px",
              marginBottom: "20px",
            }}
          >
            <h3>{booking.customerName}</h3>
            <p>{booking.mobile}</p>
            <p>{booking.packageType}</p>
            <p>
              {booking.bookingDate} |{" "}
              {booking.bookingTime}
            </p>
            <p>Guests: {booking.guests}</p>
            <p>Status: {booking.status}</p>

            <select
              defaultValue={booking.status}
              onChange={(e) =>
                updateStatus(
                  booking._id,
                  e.target.value
                )
              }
              style={{
                marginTop: "15px",
                padding: "12px",
                borderRadius: "10px",
              }}
            >
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default Bookings;