import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">
        <h1>Visit Cafe Cloud</h1>

        <div className="contact-grid">
          <div className="contact-card">
            <h2>Contact Details</h2>

            <p>📍 Cafe Cloud , Near Post office road, 431513 Hingoli. </p>
            <p>📞 +91 7821910424</p>
            <p>✉️ cafecloud@email.com</p>
            <p>🕒 Open: 10:00 AM - 11:30 PM</p>

           <div className="contact-actions">
           <a
            href="tel:+7821910424"
            className="call-btn"
           >
            📞 Call Now
          </a>

       <a
        href="https://wa.me/917821910424?text=Hi%20Cafe%20Cloud,%20I%20want%20to%20reserve%20a%20table."
        target="_blank"
        rel="noreferrer"
        className="whatsapp-btn"
       >
        💬 WhatsApp
        </a>
        </div>
          </div>

          <div className="contact-card">
            <h2>Location Map</h2>

            <iframe
              title="Cafe Location"
              src="https://www.google.com/maps?q=Pune&output=embed"
              width="100%"
              height="350"
              style={{
                border: 0,
                borderRadius: "18px",
              }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Contact;