import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function Navbar() {
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const [showMenu, setShowMenu] =
    useState(false);

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="navbar">
      <div className="logo">Cafe Cloud</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/contact">Contact</Link>

        <Link to="/cart" className="cart-link">
          Cart
          {totalItems > 0 && (
            <span className="cart-badge">
              {totalItems}
            </span>
          )}
        </Link>
        <Link to="/about">About</Link>
        <Link to="/staff-login">Staff</Link>

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <div className="profile-menu">
            <button
              className="profile-btn"
              onClick={() =>
                setShowMenu(!showMenu)
              }
            >
              👤 Profile ▼
            </button>

            {showMenu && (
              <div className="dropdown-menu">
                <Link to="/my-orders">
                  My Orders
                </Link>

                <Link to="/my-bookings">
                  My Bookings
                </Link>

                <button
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;