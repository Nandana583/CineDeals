import React from "react";
import Footer from "../components/Footer";

const Tickets = () => {
  return (
    <>
      <div className="tickets-page">
        <h2>🎟️ Book Movie Tickets</h2>

        <div className="ticket-box">
          <p>Select movie, theatre & showtime</p>
          <button>Proceed to Payment</button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Tickets;
