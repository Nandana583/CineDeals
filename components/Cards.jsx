// import React from "react";

// const Cards = () => {
//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>Movies</div>
//       <div style={styles.card}>Trailers</div>
//       <div style={styles.card}>Theaters</div>
//       <div style={styles.card}>Offers</div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     gap: "20px",
//     justifyContent: "center",
//     marginTop: "30px",
//     flexWrap: "wrap",
//   },
//   card: {
//     width: "180px",
//     padding: "20px",
//     textAlign: "center",
//     borderRadius: "10px",
//     backgroundColor: "#ffffff",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
// };

// export default Cards;
import React from "react";
import { useNavigate } from "react-router-dom";

const Cards = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card} onClick={() => navigate("/movies")}>
        Movies
      </div>

      <div style={styles.card} onClick={() => navigate("/trailers")}>
        Trailers
      </div>

      <div style={styles.card} onClick={() => navigate("/cinemas")}>
        Theaters
      </div>

      <div
        style={{ ...styles.card, backgroundColor: "#ffe6e6" }}
        onClick={() => navigate("/promotions")}
      >
        Promotions
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginTop: "30px",
    flexWrap: "wrap",
  },
  card: {
    width: "180px",
    padding: "20px",
    textAlign: "center",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "transform 0.2s",
  },
};

export default Cards;
