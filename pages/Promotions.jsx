import React from "react";
import Footer from "../components/Footer";
import movies from "../data/movies";

const Promotions = () => {
  const promoText = [
    "🔥 10% Cashback",
    "₹100 OFF",
    "Weekend Special",
    "Limited Time Deal",
  ];

  return (
    <>
      <div className="promo-page">
        <h2>🔥 Movie Promotions – Book CineDeals</h2>

        <div className="movie-grid">
          {movies.map((movie, index) => (
            <div className="movie-card" key={index}>
              <img src={movie.image} alt={movie.title} />
              <h3>{movie.title}</h3>
              <p>⭐ Rating: {movie.rating}</p>
              <span className="offer">
                {promoText[index % promoText.length]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Promotions;
