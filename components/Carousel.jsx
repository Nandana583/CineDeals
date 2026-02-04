import { useState, useEffect } from "react";
import "./Carousel.css";

// import car1 from "../assets/car1.jpg";
// import car2 from "../assets/car2.jpg";
// import car3 from "../assets/car3.jpg";

const slides = [
  // car1,
  // car2,
  // car3,
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80",
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="carousel"
      // style={{ backgroundImage: `url(${slides[current]})` }}
    >
      <img src={slides[current]} alt="movie banner" className="carousel-img" />

      <button
        className="nav left"
        onClick={() =>
          setCurrent(current === 0 ? slides.length - 1 : current - 1)
        }
      >
        ❮
      </button>

      <button
        className="nav right"
        onClick={() => setCurrent((current + 1) % slides.length)}
      >
        ❯
      </button>
    </div>
  );
};

export default Carousel;
