import { useEffect, useState} from "react";
import { useLocation, useParams, useNavigate } from "react-router";
import MoviesComponent from "../../components/movies";
import { ACCESS_TOKEN, BASE_URL } from "../../constant";
import { usePopular } from "../../hooks/Movies/usePopular";

const Movies = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const param = useParams();
  
  // States kategori film
  const [nowPlayingList, setNowPlayingList] = useState([]);
  const [upcomingList, setUpcomingList] = useState([]);
  const [topRatedList, setTopRatedList] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  // States fitur Search
  const { popularMovie } = usePopular(); 
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  console.log({ location, param });

  const handleMovieClick = (id: number) => {
    navigate(`/movies-page/${id}`);
  };

  const fetchAllMovies = async () => {
    try {
      const headers = {
        accept: "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      };

      const [nowPlayingRes, upcomingRes, topRatedRes] = await Promise.all([
        fetch(`${BASE_URL}movie/now_playing?page=1&language=en-US`, { method: "GET", headers }),
        fetch(`${BASE_URL}movie/upcoming?page=1&language=en-US`, { method: "GET", headers }),
        fetch(`${BASE_URL}movie/top_rated?page=1&language=en-US`, { method: "GET", headers }),
      ]);

      const nowPlayingData = await nowPlayingRes.json();
      const upcomingData = await upcomingRes.json();
      const topRatedData = await topRatedRes.json();

      setNowPlayingList(nowPlayingData.results || []);
      setUpcomingList(upcomingData.results || []);
      setTopRatedList(topRatedData.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  // 1. Fungsi inti untuk eksekusi pencarian ke API
  const searchMovies = async (query: string) => {
    try {
      const res = await fetch(
        `${BASE_URL}search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
        {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${ACCESS_TOKEN}`,
          },
        }
      );
      const data = await res.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  };

  // 2. Trik Cicilan Efektif: Debounce search agar tidak lag & hemat kuota API
  useEffect(() => {
    if (!searchQuery.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    const delayDebounceFn = setTimeout(() => {
      searchMovies(searchQuery);
    }, 500); // Menunggu user berhenti mengetik selama 500ms, baru tembak API

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  useEffect(() => {
    fetchAllMovies();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100 px-6 py-10 md:px-12 space-y-12 font-sans">
      
      {/* ================= HEADER & SEARCH BAR ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-slate-800 pb-6">
        <div className="space-y-3">
          {/* Tombol Back Minimalis */}
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span className="transition-transform group-hover:-translate-x-0.5">←</span> 
            Back
          </button>
          
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">Explore Movies</h1>
            <p className="text-sm text-slate-400 mt-1">Temukan film favoritmu di sini.</p>
          </div>
        </div>
        
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500">🔍</span>
          <input
            type="text"
            placeholder="Search movie by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} // Langsung ubah query di sini
            className="w-full bg-slate-900 border border-slate-800 text-slate-100 placeholder:text-slate-500 pl-11 pr-4 py-3 rounded-2xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all shadow-inner text-sm"
          />
        </div>
      </div>

      {loading ? (
        <div className="w-full flex justify-center items-center py-40">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
      ) : isSearching ? (
        
        // 3. SEKARANG AMAN: Dibungkus dengan fragment (<></>) agar tidak merah
        <>
          <section className="space-y-6">
            <div className="flex items-center space-x-3">
              <span className="w-1 h-6 bg-red-600 rounded-full"></span>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Search Results for "{searchQuery}"
              </h2>
            </div>
            
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {searchResults.map((el: any, index) => (
                  <div key={index} className="transition-all duration-300 hover:scale-105">
                    <MoviesComponent movie={el} onClick={() => handleMovieClick(el.id)} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-sm">
                🎬 No movies found matching your search.
              </div>
            )}
          </section>
        </>

      ) : (
        
        // Halaman Utama Kategori Film
        <div className="space-y-12">
          
          {/* SECTION 1: NOW PLAYING */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="w-1 h-6 bg-red-600 rounded-full"></span>
              <h2 className="text-xl font-bold tracking-tight text-white">Now Playing</h2>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x">
              {nowPlayingList.map((el: any, index) => (
                <div key={index} className="snap-start shrink-0 transition-transform duration-300 hover:scale-105">
                  <MoviesComponent movie={el} onClick={() => handleMovieClick(el.id)} />
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 2: UPCOMING */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
              <h2 className="text-xl font-bold tracking-tight text-white">Upcoming</h2>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x">
              {upcomingList.map((el: any, index) => (
                <div key={index} className="snap-start shrink-0 transition-transform duration-300 hover:scale-105">
                  <MoviesComponent movie={el} onClick={() => handleMovieClick(el.id)} />
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: TOP RATED */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
              <h2 className="text-xl font-bold tracking-tight text-white">Top Rated</h2>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x">
              {topRatedList.map((el: any, index) => (
                <div key={index} className="snap-start shrink-0 transition-transform duration-300 hover:scale-105">
                  <MoviesComponent movie={el} onClick={() => handleMovieClick(el.id)} />
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 4: POPULAR MOVIES */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
              <h2 className="text-xl font-bold tracking-tight text-white">Popular Movies</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {popularMovie.map((el: any, index) => (
                <div key={index} className="transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/40">
                  <MoviesComponent movie={el} onClick={() => handleMovieClick(el.id)} />
                </div>
              ))}
            </div>
          </section>

        </div>
      )}
    </div>
  );
};

export default Movies;