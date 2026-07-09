import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Contact from "./pages/Contact";
import StaffLogin from "./pages/StaffLogin";
import MarkAttendance from "./pages/MarkAttendance";
import StaffPortal from "./pages/StaffPortal";
import About from "./pages/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/staff-login" element={<StaffLogin />} />
      <Route path="/mark-attendance" element={<MarkAttendance />} />
      <Route path="/staff-portal" element={<StaffPortal />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;