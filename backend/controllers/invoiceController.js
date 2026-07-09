const PDFDocument = require("pdfkit");
const Order = require("../models/Order");

exports.generateInvoice =
  async (req, res) => {
    try {
      const order =
        await Order.findById(
          req.params.id
        );

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found",
        });
      }

      const gst =
        Math.round(
          order.totalAmount * 0.05
        );

      const grandTotal =
        order.totalAmount + gst;

      const doc =
        new PDFDocument({
          margin: 50,
        });

      res.setHeader(
        "Content-Type",
        "application/pdf"
      );

      res.setHeader(
        "Content-Disposition",
        `attachment; filename=Invoice-${order._id}.pdf`
      );

      doc.pipe(res);

      // Header
      doc
        .fontSize(26)
        .fillColor("#b8860b")
        .text("Cafe Cloud", {
          align: "center",
        });

      doc
        .fontSize(14)
        .fillColor("black")
        .text(
          "Premium Lounge & Cafe",
          { align: "center" }
        );

      doc.moveDown(2);

      doc.fontSize(12);
      doc.text(
        `Invoice No: ${order._id}`
      );
      doc.text(
        `Customer: ${order.customerName}`
      );
      doc.text(
        `Mobile: ${order.mobile}`
      );
      doc.text(
        `Payment: ${order.paymentStatus}`
      );
      doc.text(
        `Status: ${order.orderStatus}`
      );

      doc.moveDown();

      doc
        .fontSize(16)
        .fillColor("#b8860b")
        .text("Order Details");

      doc.moveDown(0.5);

      order.items.forEach((item) => {
        doc
          .fontSize(12)
          .fillColor("black")
          .text(
            `${item.name}  | Qty: ${item.quantity} | ₹${item.price}`
          );
      });

      doc.moveDown();

      doc.text(
        `Subtotal: ₹${order.totalAmount}`
      );
      doc.text(`GST (5%): ₹${gst}`);
      doc.text(
        `Grand Total: ₹${grandTotal}`
      );

      doc.moveDown(2);

      doc
        .fontSize(14)
        .fillColor("#2e7d32")
        .text(
          "Thank you for choosing Cafe Cloud ☕✨",
          { align: "center" }
        );

      doc
        .fontSize(11)
        .fillColor("black")
        .text(
          '"Good food, good mood, delivered fresh to your door."',
          { align: "center" }
        );

      doc.end();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };