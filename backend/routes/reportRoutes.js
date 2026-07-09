const express = require("express");
const router = express.Router();

const {
  downloadRevenueReport,
} = require("../controllers/reportController");

router.get(
  "/revenue",
  downloadRevenueReport
);

module.exports = router;