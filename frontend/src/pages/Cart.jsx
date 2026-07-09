import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function Cart() {
    const navigate = useNavigate();
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />

      <div className="cart-page">
        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            {cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>

                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.name)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.name)}>+</button>
                </div>

                <h4>₹{item.price * item.quantity}</h4>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.name)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="cart-total">
              <h2>Total: ₹{totalPrice}</h2>
                        <button onClick={() => navigate("/checkout")}>
            Proceed To Checkout
            </button>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Cart;