import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";


import birthday from "../assets/images/birthday-package.jpg";
import anniversary from "../assets/images/anniversary-package.jpg";
import theatre from "../assets/images/private-theatre.jpg";
import openSpace from "../assets/images/open-space.jpg";
import Footer from "../components/Footer";

function Booking() {
  const packages = [
    {
      name: "Birthday Package",
      image: birthday,
    },
    {
      name: "Anniversary Package",
      image: anniversary,
    },
    {
      name: "Private Theatre Date Night",
      image: theatre,
    },
    {
      name: "Family Open Space Dinner",
      image: openSpace,
    },
  ];

  const [formData, setFormData] = useState({
    customerName: "",
    mobile: "",
    packageType: "Birthday Package",
    bookingDate: "",
    bookingTime: "",
    guests: 2,
    specialNote: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const selectPackage = (name) => {
    setFormData({
      ...formData,
      packageType: name,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      const res = await axios.post(
        "http://localhost:5000/api/bookings/create",
        {
          userId: user?._id,
          ...formData,
        }
      );

      alert(res.data.message);
    } catch (error) {
      alert("Booking failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="booking-page">
        <h1> Cloud Luxury Celebrations</h1>

        <div className="booking-grid">
          {packages.map((item, index) => (
            <div
              key={index}
              className={`booking-card ${
                formData.packageType ===
                item.name
                  ? "selected-booking"
                  : ""
              }`}
              onClick={() =>
                selectPackage(item.name)
              }
            >
              <img
                src={item.image}
                alt={item.name}
              />
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>

        <form
          className="auth-card"
          onSubmit={handleBooking}
        >
          <h1>
            Book: {formData.packageType}
          </h1>

          <input
            type="text"
            name="customerName"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="bookingDate"
            onChange={handleChange}
            required
          />

          <input
            type="time"
            name="bookingTime"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="guests"
            placeholder="Guests"
            onChange={handleChange}
            required
          />

          <textarea
            name="specialNote"
            placeholder="Special Note"
            onChange={handleChange}
          />

          <button type="submit">
            Book Now
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Booking;