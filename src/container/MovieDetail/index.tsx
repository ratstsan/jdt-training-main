import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ACCESS_TOKEN, BASE_URL } from "../../constant";

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<any>(null);
  const [trailerKey, setTrailerKey] = useState<string | null>(null); // State baru untuk menyimpan key YouTube
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const headers = {
          accept: "application/json",
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        };

        // 1. Fetch data detail film seperti biasa
        const movieRes = await fetch(`${BASE_URL}movie/${id}?language=en-US`, { method: "GET", headers });
        const movieData = await movieRes.json();
        setMovie(movieData);

        // 2. Fetch data video/trailer secara paralel
        const videoRes = await fetch(`${BASE_URL}movie/${id}/videos?language=en-US`, { method: "GET", headers });
        const videoData = await videoRes.json();

        // 3. Cari video yang tipenya 'Trailer' dan bersumber dari 'YouTube'
        const trailer = videoData.results?.find(
          (vid: any) => vid.site === "YouTube" && vid.type === "Trailer"
        );

        if (trailer) {
          setTrailerKey(trailer.key); // Simpan key unik YouTube (misal: dQw4w9WgXcQ)
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center text-slate-200">
        <p>Movie data not found.</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-indigo-400 hover:underline">Back</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      {/* Banner Latar Belakang */}
      <div className="relative h-[40vh] md:h-[60vh] w-full overflow-hidden">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-full object-cover object-top opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 md:left-12 bg-slate-900/80 backdrop-blur-md border border-slate-800 px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition-all cursor-pointer"
        >
          ← Back
        </button>
      </div>

      {/* Konten Utama */}
      <div className="max-w-5xl mx-auto px-6 -mt-24 md:-mt-40 relative z-10 flex flex-col md:flex-row gap-8 items-start">
        
        {/* POSTER */}
        <div className="w-44 md:w-64 shrink-0 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl shadow-black border border-slate-800 bg-slate-900">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* DETAIL INFO (JUDUL & DESKRIPSI) */}
        <div className="space-y-6 flex-1 pt-4 md:pt-44 w-full">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {movie.title}
            </h1>
            {movie.tagline && <p className="text-slate-400 italic text-sm md:text-base">"{movie.tagline}"</p>}
          </div>

          {/* Metadata */}
          <div className="flex flex-wrap gap-3 text-xs md:text-sm font-medium">
            <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300">
              📅 {movie.release_date?.split("-")[0]}
            </span>
            <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300">
              ⏱️ {movie.runtime} min
            </span>
            <span className="bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl text-amber-400 font-bold">
              ⭐ {movie.vote_average?.toFixed(1)} / 10
            </span>
          </div>

          {/* OVERVIEW / DESKRIPSI */}
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-xl font-bold text-white tracking-tight">Overview</h2>
            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              {movie.overview}
            </p>
          </div>

          {/* ================= NEW: TRAILER SECTION ================= */}
          <div className="space-y-4 pt-6">
            <div className="flex items-center space-x-3">
              <span className="w-1 h-6 bg-red-600 rounded-full"></span>
              <h2 className="text-xl font-bold text-white tracking-tight">Official Trailer</h2>
            </div>
            
            {trailerKey ? (
              // Aspek rasio video youtube standar 16:9 yang responsif
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 shadow-xl shadow-black/30">
                <iframe
                  src={`https://www.youtube.com/embed/${trailerKey}`}
                  title="Official Trailer"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              // fallback jika film tidak punya video trailer resmi di TMDB
              <div className="w-full py-12 bg-slate-900/40 border border-slate-850 rounded-2xl flex justify-center items-center text-slate-500 text-sm">
                🎬 Trailer not available for this movie.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default MovieDetail;