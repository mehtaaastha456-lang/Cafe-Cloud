import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        color: "white",
        padding: "60px 8% 25px",
        borderTop: "1px solid #222",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr 1fr 1fr",
          gap: "35px",
          marginBottom: "35px",
        }}
      >
        {/* Brand */}
        <div>
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "15px",
              fontSize: "32px",
            }}
          >
            Cafe Cloud
          </h2>

          <p
            style={{
              color: "#bbb",
              lineHeight: "1.8",
            }}
          >
            Premium dining, memorable moments,
            luxury bookings, and rich flavors —
            all in one digital café experience.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "14px",
            }}
          >
            Quick Links
          </h3>

          <FooterLink to="/">Home</FooterLink>
          <FooterLink to="/about">About</FooterLink>
          <FooterLink to="/menu">Menu</FooterLink>
          <FooterLink to="/booking">Booking</FooterLink>
          <FooterLink to="/contact">Contact</FooterLink>
        </div>

        {/* Contact */}
        <div>
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "14px",
            }}
          >
            Contact
          </h3>

          <p>📞 +91 7821910424</p>
          <p>✉ cafecloud@gmail.com</p>
          <p>📍 Hingoli, Maharashtra</p>
        </div>

        {/* Timing */}
        <div>
          <h3
            style={{
              color: "#d4af37",
              marginBottom: "14px",
            }}
          >
            Opening Hours
          </h3>

          <p>Mon - Fri : 9 AM - 11 PM</p>
          <p>Sat - Sun : 10 AM - 12 AM</p>
          <p>Luxury Dining Open Daily</p>
        </div>
      </div>

      <hr
        style={{
          border: "1px solid #1f1f1f",
          marginBottom: "20px",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#888",
        }}
      >
        © 2026 Cafe Cloud • Made with ❤️ for
        premium dining experiences
      </p>
    </footer>
  );
}

function FooterLink({ to, children }) {
  return (
    <p style={{ marginBottom: "10px" }}>
      <Link
        to={to}
        style={{
          color: "#bbb",
          textDecoration: "none",
        }}
      >
        {children}
      </Link>
    </p>
  );
}

export default Footer;