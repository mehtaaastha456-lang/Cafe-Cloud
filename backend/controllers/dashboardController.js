const Order = require("../models/Order");
const Booking = require("../models/Booking");
const Attendance = require("../models/Attendance");

exports.getDashboardStats =
  async (req, res) => {
    try {
      const orders =
        await Order.find();
      const bookings =
        await Booking.find();
      const attendance =
        await Attendance.find();

      const today =
        new Date();
      const currentMonth =
        today.getMonth();
      const currentYear =
        today.getFullYear();

      const paidOrders =
        orders.filter(
          (o) =>
            o.paymentStatus === "Paid"
        );

      // Total Revenue
      const revenue = paidOrders.reduce(
        (sum, item) =>
          sum + item.totalAmount,
        0
      );

      // Today's Revenue
      const todayRevenue =
        paidOrders
          .filter((o) => {
            const d = new Date(
              o.createdAt
            );

            return (
              d.toDateString() ===
              today.toDateString()
            );
          })
          .reduce(
            (sum, item) =>
              sum +
              item.totalAmount,
            0
          );

      // Monthly Revenue
      const monthlyRevenue =
        paidOrders
          .filter((o) => {
            const d = new Date(
              o.createdAt
            );

            return (
              d.getMonth() ===
                currentMonth &&
              d.getFullYear() ===
                currentYear
            );
          })
          .reduce(
            (sum, item) =>
              sum +
              item.totalAmount,
            0
          );

      // Yearly Revenue
      const yearlyRevenue =
        paidOrders
          .filter((o) => {
            const d = new Date(
              o.createdAt
            );

            return (
              d.getFullYear() ===
              currentYear
            );
          })
          .reduce(
            (sum, item) =>
              sum +
              item.totalAmount,
            0
          );

      const pendingOrders =
        orders.filter(
          (o) =>
            o.orderStatus !==
            "Delivered"
        ).length;

      const confirmedBookings =
        bookings.filter(
          (b) =>
            b.status ===
            "Confirmed"
        ).length;

      const customers =
        new Set(
          orders.map((o) =>
            String(o.userId)
          )
        ).size;

      const presentCount =
        attendance.filter(
          (a) =>
            a.attendanceStatus ===
            "Present"
        ).length;

      const lateCount =
        attendance.filter(
          (a) =>
            a.attendanceStatus ===
            "Late"
        ).length;

      res.status(200).json({
        success: true,
        stats: {
          revenue,
          todayRevenue,
          monthlyRevenue,
          yearlyRevenue,
          pendingOrders,
          confirmedBookings,
          customers,
          presentCount,
          lateCount,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };