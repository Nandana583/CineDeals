import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert("Searching for: " + search);
    setSearch("");
  };

  const linkStyle = {
    backgroundColor: "rgba(180, 17, 5, 0.587)",
    color: "white",
    padding: "8px 16px",
    borderRadius: "5px",
    fontWeight: "bold",
    textDecoration: "none",
    whiteSpace: "nowrap",
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "white",
        flexWrap: "wrap",
      }}
    >
      {/* Logo → Home */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <h1
          style={{
            margin: 0,
            color: "rgba(180, 17, 5, 0.587)",
            fontSize: "30px",
          }}
        >
          MovieeLite
        </h1>
      </Link>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/tickets" style={linkStyle}>
          Tickets
        </Link>
        <Link to="/movies" style={linkStyle}>
          Movies
        </Link>
        <Link to="/trailers" style={linkStyle}>
          Trailers
        </Link>
        <Link to="/promotions" style={linkStyle}>
          Events & Promos
        </Link>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ marginTop: "5px" }}>
        <input
          type="text"
          placeholder="Search movies, cinemas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "6px 10px",
            borderRadius: "5px",
            border: "1.5px solid rgba(180, 17, 5, 0.587)",
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "5px",
            padding: "6px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "rgba(180, 17, 5, 0.587)",
            color: "white",
            cursor: "pointer",
          }}
        >
          Find
        </button>
      </form>
    </nav>
  );
};

export default Navbar;
