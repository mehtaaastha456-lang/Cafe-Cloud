const express = require("express");
const router = express.Router();

const {
  staffLogin,
  markAttendance,
  getAttendance,
} = require("../controllers/staffController");

router.post("/login", staffLogin);
router.post("/mark", markAttendance);
router.get("/all", getAttendance);

module.exports = router;