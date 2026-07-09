import { Routes, Route } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin";
import AdminOtp from "./pages/AdminOtp";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Bookings from "./pages/Bookings";
import Attendance from "./pages/Attendance";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLogin />} />
      <Route path="/otp" element={<AdminOtp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/attendance" element={<Attendance />} />
    </Routes>
  );
}

export default App;