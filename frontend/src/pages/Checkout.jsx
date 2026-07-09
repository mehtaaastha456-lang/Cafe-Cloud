import { useState } from "react";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import axios from "axios";
import Footer from "../components/Footer";

function Checkout() {
  const { cartItems, totalPrice } =
    useCart();

  const [deliveryType, setDeliveryType] =
    useState("Home Delivery");

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");

  const [formData, setFormData] =
    useState({
      customerName: "",
      mobile: "",
      email: "",
      address: "",
      city: "",
      pincode: "",
    });

  const deliveryCharge =
    deliveryType === "Home Delivery"
      ? totalPrice >= 500
        ? 0
        : 49
      : 0;

  const finalAmount =
    totalPrice + deliveryCharge;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const saveOrder = async (
    paymentStatus = "Pending"
  ) => {
    const user = JSON.parse(
      localStorage.getItem("user") ||
        "null"
    );

    const orderData = {
      userId: user?._id,
      ...formData,
      deliveryType,
      items: cartItems,
      totalAmount: finalAmount,
      paymentStatus,
    };

    const res = await axios.post(
      "http://localhost:5000/api/orders/create",
      orderData
    );

    alert(res.data.message);
  };

  const handleOrder = async () => {
    try {
      if (
        paymentMethod ===
        "Cash on Delivery"
      ) {
        await saveOrder("Pending");
        return;
      }

      const paymentRes =
        await axios.post(
          "http://localhost:5000/api/payment/create",
          {
            amount: finalAmount,
          }
        );

      const order =
        paymentRes.data.order;

      const options = {
        key: import.meta.env
          .VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Cafe Cloud",
        description:
          "Premium Order Payment",
        order_id: order.id,

        handler: async function () {
          await saveOrder("Paid");
          alert(
            "Payment Successful"
          );
        },

        theme: {
          color: "#d4af37",
        },
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.log(error);
      alert("Payment failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="checkout-page">
        <h1>Luxury Checkout</h1>

        <div className="checkout-grid">
          <div className="checkout-form">
            <input
              type="text"
              name="customerName"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder="Full Address"
              onChange={handleChange}
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              onChange={handleChange}
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              onChange={handleChange}
            />

            <select
              value={deliveryType}
              onChange={(e) =>
                setDeliveryType(
                  e.target.value
                )
              }
            >
              <option>
                Home Delivery
              </option>
              <option>Pickup</option>
              <option>Dine In</option>
            </select>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(
                  e.target.value
                )
              }
            >
              <option>
                Cash on Delivery
              </option>
              <option>
                Pay Online
              </option>
            </select>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-line">
              <span>Items Total</span>
              <span>
                ₹{totalPrice}
              </span>
            </div>

            <div className="summary-line">
              <span>Delivery</span>
              <span>
                ₹{deliveryCharge}
              </span>
            </div>

            <div className="summary-line total">
              <span>Total</span>
              <span>
                ₹{finalAmount}
              </span>
            </div>

            <button
              className="place-order-btn"
              onClick={handleOrder}
            >
              Pay ₹{finalAmount}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;