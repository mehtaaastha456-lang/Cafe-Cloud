const express = require("express");
const router = express.Router();

const {
  generateInvoice,
} = require("../controllers/invoiceController");

router.get(
  "/:id",
  generateInvoice
);

module.exports = router;