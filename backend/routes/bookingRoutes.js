const express = require("express");
const router = express.Router();

const {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");

router.post("/create", createBooking);
router.get("/user/:userId", getUserBookings);
router.get("/all", getAllBookings);
router.put("/update/:id", updateBookingStatus);

module.exports = router;