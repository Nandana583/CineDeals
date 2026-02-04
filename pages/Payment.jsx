import React from "react";
import Footer from "../components/Footer";

const Payment = () => {
  return (
    <>
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1 style={{ color: "rgba(180, 17, 5, 0.587)" }}>Payment Page</h1>

        <p>Select a payment method to continue</p>

        <div style={{ marginTop: "20px" }}>
          <button style={btnStyle}>UPI</button>
          <button style={btnStyle}>Credit Card</button>
          <button style={btnStyle}>Debit Card</button>
        </div>
      </div>

      <Footer />
    </>
  );
};

const btnStyle = {
  padding: "10px 20px",
  margin: "10px",
  backgroundColor: "rgba(180, 17, 5, 0.587)",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Payment;
