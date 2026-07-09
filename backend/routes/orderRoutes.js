const express = require("express");
const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

router.post("/create", createOrder);
router.get("/user/:userId", getUserOrders);
router.get("/all", getAllOrders);
router.put("/update/:id", updateOrderStatus);

module.exports = router;