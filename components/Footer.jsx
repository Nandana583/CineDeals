import React from "react";

const Footer = () => {
  return (
    <div
      style={{
        backgroundColor: "black",
        color: "#e5e7eb",
        padding: "40px 20px",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "30px",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {/* Brand */}
        <div>
          <h2
            style={{ color: "rgba(180, 17, 5, 0.587)", marginBottom: "10px" }}
          >
            MovieeLite
          </h2>
          <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
            Book movie tickets, explore cinemas, trailers, events and exclusive
            offers.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3
            style={{ color: "rgba(180, 17, 5, 0.587)", marginBottom: "10px" }}
          >
            Quick Links
          </h3>
          <p>Home</p>
          <p>Movies</p>
          <p>Cinemas</p>
          <p>Events & Offers</p>
        </div>

        {/* Support */}
        <div>
          <h3
            style={{ color: "rgba(180, 17, 5, 0.587)", marginBottom: "10px" }}
          >
            Support
          </h3>

          <p>Help Center</p>
          <p>FAQs</p>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>

        {/* Social */}
        <div>
          <h3
            style={{ color: "rgba(180, 17, 5, 0.587)", marginBottom: "10px" }}
          >
            Follow Us
          </h3>
          <p>🌐 Website</p>
          <p>📘 Facebook</p>
          <p>📸 Instagram</p>
          <p>🐦 Twitter</p>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          textAlign: "center",
          marginTop: "30px",
          borderTop: "1px solid #334155",
          paddingTop: "15px",
          fontSize: "13px",
          color: "black",
        }}
      >
        © 2026 MovieeLite. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
