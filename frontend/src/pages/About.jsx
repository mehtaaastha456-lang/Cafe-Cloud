import Navbar from "../components/Navbar";
import about1 from "../assets/images/about1.jpg";
import about2 from "../assets/images/about2.jpg";
import about3 from "../assets/images/about3.jpg";


function About() {
  return (
    <>
      <Navbar />
      

      <div
        style={{
          background: "#0d0d0d",
          color: "white",
          minHeight: "100vh",
          padding: "60px 8%",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
          <h1
            style={{
              fontSize: "52px",
              color: "#d4af37",
              marginBottom: "15px",
            }}
          >
            About Cafe Cloud
          </h1>

          <p
            style={{
              maxWidth: "850px",
              margin: "auto",
              color: "#bbb",
              lineHeight: "1.9",
              fontSize: "18px",
            }}
          >
            Cafe Cloud is a premium digital café
            experience designed for food lovers,
            families, and luxury dining seekers.
            We combine elegant ambiance, rich
            flavors, and seamless online
            convenience into one beautiful
            platform.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3,1fr)",
            gap: "25px",
            marginBottom: "70px",
          }}
        >
          {[about1, about2, about3].map(
            (img, index) => (
              <img
                key={index}
                src={img}
                alt="Cafe"
                style={{
                  width: "100%",
                  height: "320px",
                  objectFit: "cover",
                  borderRadius: "24px",
                }}
              />
            )
          )}
        </div>

        <div
          style={{
            background: "#171717",
            padding: "40px",
            borderRadius: "24px",
            marginBottom: "35px",
          }}
        >
          <h2
            style={{
              color: "#d4af37",
              marginBottom: "15px",
            }}
          >
            Our Story
          </h2>

          <p
            style={{
              color: "#ccc",
              lineHeight: "1.9",
            }}
          >
            Cafe Cloud was built with a simple
            dream — to create a luxury café
            experience where food, comfort, and
            technology come together beautifully.
            From premium coffee and gourmet meals
            to celebration bookings and digital
            ordering, every detail is crafted for
            unforgettable moments.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: "25px",
          }}
        >
          <div
            style={{
              background: "#171717",
              padding: "35px",
              borderRadius: "24px",
            }}
          >
            <h2
              style={{
                color: "#d4af37",
                marginBottom: "15px",
              }}
            >
              Our Mission
            </h2>

            <p
              style={{
                color: "#ccc",
                lineHeight: "1.9",
              }}
            >
              To redefine café culture through
              luxury dining, memorable customer
              experiences, digital convenience,
              and premium hospitality.
            </p>
          </div>

          <div
            style={{
              background: "#171717",
              padding: "35px",
              borderRadius: "24px",
            }}
          >
            <h2
              style={{
                color: "#d4af37",
                marginBottom: "15px",
              }}
            >
              Why Choose Us
            </h2>

            <p
              style={{
                color: "#ccc",
                lineHeight: "1.9",
              }}
            >
              Premium taste, elegant ambiance,
              luxury bookings, fast delivery,
              digital payment, invoice billing,
              and customer-first service —
              everything in one premium place.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
  
}


export default About;