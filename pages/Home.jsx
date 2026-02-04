import { useRef } from "react";
import Carousel from "../components/Carousel";
import MovieCard from "../components/MovieCard";
import "./Home.css";
import leo from "../assets/leo.jpg";
import salaar from "../assets/salaar.jpg";
import jawaan from "../assets/jawaan.jpg";
import kgf2 from "../assets/kgf2.jpg";
import Footer from "../components/Footer";

const movies = [
  {
    title: "Leo",
    rating: "8.5",
    image: leo,
  },
  {
    title: "Salaar",
    rating: "8.8",
    image: salaar,
  },
  {
    title: "Jawan",
    rating: "8.2",
    image: jawaan,
  },
  {
    title: "KGF Chapter 2",
    rating: "8.6",
    image: kgf2,
  },
];

const Home = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -220, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 220, behavior: "smooth" });
  };

  return (
    <div className="home">
      <Carousel />

      <h1 className="section-title">Recommended Movies</h1>

      <div className="movie-slider-container">
        <button className="arrow left" onClick={scrollLeft}>
          ❮
        </button>

        <div className="movie-grid" ref={scrollRef}>
          {movies.map((movie, index) => (
            <MovieCard
              key={index}
              title={movie.title}
              image={movie.image}
              rating={movie.rating}
            />
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>
          ❯
        </button>
      </div>

      {/* ✅ FOOTER ADDED — nothing else changed */}
      <Footer />
    </div>
  );
};

export default Home;
