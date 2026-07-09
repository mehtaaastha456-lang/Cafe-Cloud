import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Welcome to Cafe Cloud ☕</h1>
        <p>Luxury Dining Experience with Premium Veg Delights</p>

        <button onClick={() => navigate("/menu")}>
          Explore Menu
        </button>
      </div>
      
      <Footer />
    </>
  );
}

export default Home;