const express = require("express");
const router = express.Router();

const {
  adminLogin,
  verifyAdminOtp,
} = require("../controllers/adminController");

router.post("/login", adminLogin);
router.post("/verify-otp", verifyAdminOtp);

module.exports = router;