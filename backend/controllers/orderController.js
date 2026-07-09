const Order = require("../models/Order");
const PDFDocument = require("pdfkit");
const nodemailer = require("nodemailer");

/* mail config */
const transporter =
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.ADMIN_EMAIL,
      pass:
        process.env.ADMIN_APP_PASSWORD,
    },
  });

/* Create Order */
exports.createOrder = async (
  req,
  res
) => {
  try {
    const order =
      await Order.create(req.body);

    const doc =
      new PDFDocument({
        margin: 50,
      });

    const buffers = [];

    doc.on(
      "data",
      buffers.push.bind(buffers)
    );

    doc.on("end", async () => {
      try {
        const pdfData =
          Buffer.concat(buffers);

        if (order.email) {
          const info =
            await transporter.sendMail({
              from: process.env.ADMIN_EMAIL,
              to: order.email,
              subject:
                "Your Cafe Cloud Invoice ☕✨",
              text:
                "Thank you for choosing Cafe Cloud. Your invoice is attached.",
              attachments: [
                {
                  filename: `Invoice-${order._id}.pdf`,
                  content: pdfData,
                },
              ],
            });

          console.log(
            "Mail sent successfully:",
            info.response
          );
        }
      } catch (err) {
        console.log(
          "Mail Error:",
          err.message
        );
      }
    });

    const gst =
      Math.round(
        order.totalAmount * 0.05
      );

    const grandTotal =
      order.totalAmount + gst;

    doc
      .fontSize(24)
      .fillColor("#b8860b")
      .text("Cafe Cloud", {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(12)
      .fillColor("black");

    doc.text(
      `Customer: ${order.customerName}`
    );
    doc.text(
      `Mobile: ${order.mobile}`
    );
    doc.text(
      `Email: ${order.email}`
    );

    doc.moveDown();

    order.items.forEach((item) => {
      doc.text(
        `${item.name} | Qty: ${item.quantity} | ₹${item.price}`
      );
    });

    doc.moveDown();

    doc.text(
      `Subtotal: ₹${order.totalAmount}`
    );
    doc.text(`GST: ₹${gst}`);
    doc.text(
      `Grand Total: ₹${grandTotal}`
    );

    doc.moveDown(2);

    doc
      .fillColor("#2e7d32")
      .text(
        "Thank you for choosing Cafe Cloud ☕✨",
        {
          align: "center",
        }
      );

    doc.end();

    res.status(201).json({
      success: true,
      message:
        "Order placed successfully + invoice mailed",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* User Orders */
exports.getUserOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find({
        userId:
          req.params.userId,
      }).sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* Admin All Orders */
exports.getAllOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find().sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* Update Order Status */
exports.updateOrderStatus =
  async (req, res) => {
    try {
      const { status } =
        req.body;

      const order =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            orderStatus: status,
          },
          {
            new: true,
          }
        );

      res.status(200).json({
        success: true,
        message:
          "Order updated",
        order,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };