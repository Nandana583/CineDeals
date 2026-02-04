import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Trailers from "./pages/Trailers";
import Promotions from "./pages/Promotions";
import Tickets from "./pages/Tickets";
import Payment from "./pages/Payment";
import movies from "./data/movies";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trailers" element={<Trailers />} />
        <Route path="/promotions" element={<Promotions />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/movies" element={<movies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
