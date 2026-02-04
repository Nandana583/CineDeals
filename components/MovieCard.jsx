import "./MovieCard.css";

const MovieCard = ({ title, image, rating }) => {
  return (
    <div className="movie-card">
      <img src={image} alt={title} />

      <div className="movie-info">
        <h4 color="rgba(180, 16, 5, 0.23)">{title}</h4>
        <p>⭐{rating}</p>
        <button>Book Now</button>
      </div>
    </div>
  );
};

export default MovieCard;
