import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/orders/all"
      );

      setOrders(res.data.orders || []);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/update/${id}`,
        { status }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const paymentColor = (status) => {
    return status === "Paid"
      ? "#4caf50"
      : "#ff9800";
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#0d0d0d",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1
        style={{
          color: "#d4af37",
          marginBottom: "30px",
        }}
      >
        Manage Orders
      </h1>

      {orders.length === 0 ? (
        <h2>No Orders Yet</h2>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              background: "#171717",
              padding: "25px",
              borderRadius: "16px",
              marginBottom: "20px",
            }}
          >
            <h3>{order.customerName}</h3>
            <p>📞 {order.mobile}</p>
            <p>📍 {order.city}</p>
            <p>💰 ₹{order.totalAmount}</p>

            <p
              style={{
                color: paymentColor(
                  order.paymentStatus
                ),
                fontWeight: "700",
              }}
            >
              Payment: {order.paymentStatus}
            </p>

            <p>
              Order Status:{" "}
              {order.orderStatus}
            </p>

            <select
              defaultValue={
                order.orderStatus
              }
              onChange={(e) =>
                updateStatus(
                  order._id,
                  e.target.value
                )
              }
              style={{
                marginTop: "15px",
                padding: "12px",
                borderRadius: "10px",
              }}
            >
              <option>Accepted</option>
              <option>Preparing</option>
              <option>Packed</option>
              <option>Out for delivery</option>
              <option>Delivered</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;