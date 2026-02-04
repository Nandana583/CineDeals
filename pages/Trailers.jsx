import "./Trailers.css";
import Footer from "../components/Footer";

const trailers = [
  {
    title: "Animal – Official Trailer",
    youtubeId: "8FkLRUJj-o0",
  },
  {
    title: "KGF Chapter 2 – Trailer",
    youtubeId: "JKa05nyUmuQ",
  },
  {
    title: "Leo – Official Trailer",
    youtubeId: "Po3jStA673E",
  },
  {
    title: "Salaar – Trailer",
    youtubeId: "4GPvYMKtrtI",
  },
];

const Trailers = () => {
  return (
    <>
      <div className="trailers-page">
        <h2 className="trailers-title" color="rgba(180, 17, 5, 0.587)">
          Latest Movie Trailers
        </h2>

        <div className="trailers-grid">
          {trailers.map((trailer, index) => (
            <div className="trailer-card" key={index}>
              <iframe
                src={`https://www.youtube.com/embed/${trailer.youtubeId}`}
                title={trailer.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

              <h4>{trailer.title}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Footer added */}
      <Footer />
    </>
  );
};

export default Trailers;
