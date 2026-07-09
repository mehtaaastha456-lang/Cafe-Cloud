import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import Footer from "../components/Footer";

function MyOrders() {
  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await axios.get(
        `http://localhost:5000/api/orders/user/${user._id}`
      );

      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  const downloadInvoice = (id) => {
    window.open(
      `http://localhost:5000/api/invoice/${id}`,
      "_blank"
    );
  };

  const shareOnWhatsApp = (id) => {
    const invoiceLink =
      `http://localhost:5000/api/invoice/${id}`;

    const message =
      `Thank you for choosing Cafe Cloud ☕✨%0A%0A` +
      `Your invoice is ready:%0A${invoiceLink}%0A%0A` +
      `Good food, good mood — delivered fresh to your door ❤️`;

    window.open(
      `https://wa.me/?text=${message}`,
      "_blank"
    );
  };

  const steps = [
    "Accepted",
    "Preparing",
    "Packed",
    "Out for delivery",
    "Delivered",
  ];

  return (
    <>
      <Navbar />

      <div className="orders-page">
        <h1>My Orders</h1>

        {orders.map((order) => {
          const activeStep =
            steps.indexOf(
              order.orderStatus
            );

          return (
            <div
              className="order-card"
              key={order._id}
            >
              <h3>
                Order Total: ₹
                {order.totalAmount}
              </h3>

              <p>
                Payment:{" "}
                {order.paymentStatus}
              </p>

              <p>
                Status:{" "}
                {order.orderStatus}
              </p>

              <div className="tracking-bar">
                {steps.map(
                  (step, index) => (
                    <div
                      key={index}
                      className={`step ${
                        index <=
                        activeStep
                          ? "active-step"
                          : ""
                      }`}
                    >
                      <span>{step}</span>
                    </div>
                  )
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  marginTop: "20px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() =>
                    downloadInvoice(
                      order._id
                    )
                  }
                >
                  Download Invoice PDF
                </button>

                <button
                  onClick={() =>
                    shareOnWhatsApp(
                      order._id
                    )
                  }
                  style={{
                    background:
                      "#25D366",
                    color: "white",
                  }}
                >
                  Share Invoice on WhatsApp
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Footer />
    </>
  );
}

export default MyOrders;