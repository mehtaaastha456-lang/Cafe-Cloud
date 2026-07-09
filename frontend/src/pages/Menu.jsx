import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

import pizza from "../assets/images/pizza.jpg";
import burger from "../assets/images/burger.jpg";
import pasta from "../assets/images/pasta.jpg";
import sandwich from "../assets/images/sandwich.jpg";
import coffee from "../assets/images/coffee.jpg";


function Menu() {
  const { addToCart } = useCart();

  const products = [
    {
      name: "Paneer Tikka Pizza",
      price: 299,
      offer: "10% OFF",
      image: pizza,
    },
    {
      name: "Veg Supreme Burger",
      price: 189,
      offer: "15% OFF",
      image: burger,
    },
    {
      name: "Creamy White Pasta",
      price: 249,
      offer: "5% OFF",
      image: pasta,
    },
    {
      name: "Cloud Club Sandwich",
      price: 179,
      offer: "20% OFF",
      image: sandwich,
    },
    {
      name: "Cold Coffee Premium",
      price: 149,
      offer: "12% OFF",
      image: coffee,
    },
   
  ];

  return (
    <>
      <Navbar />

      <div className="menu-section">
        <h1>Our Premium Menu</h1>

        <div className="products-grid">
          {products.map((item, index) => (
            <div
              className="product-card"
              key={index}
            >
              <img
                src={item.image}
                alt={item.name}
              />

              <span className="offer-badge">
                {item.offer}
              </span>

              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button
                onClick={() =>
                  addToCart({
                    ...item,
                    quantity: 1,
                  })
                }
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Menu;