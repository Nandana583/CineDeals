import React from "react";
import Carousel from "./Carousel";
import Cards from "./Cards";

const Demo = () => {
  return (
    <div>
      {/* Carousel only for home page */}
      <Carousel />

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        
      </h2>

      <Cards />
    </div>
  );
};

export default Demo;
