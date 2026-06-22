import type { Movie } from "../../service/Movies";
import { Label } from "../label";

interface Props {
  movie: Movie;
  onClick?: () => void; // Perbaikan kecil: ketimbang {}, void lebih tepat untuk fungsi onClick
}

const MoviesComponent = ({ movie, onClick }: Props) => {
  return (
    // 1. Container utama menggunakan group agar efek hover anak-anaknya bisa dipicu bersamaan
    <div 
      onClick={onClick} 
      className="group w-full max-w-[200px] flex flex-col space-y-3 cursor-pointer select-none"
    >
      {/* 2. Pembungkus Gambar dengan Aspek Rasio Poster Bioskop (Aspect Video/Poster) */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl bg-slate-800 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-black/50">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} // Menggunakan /w500 agar load gambar lebih cepat & efisien dibanding /original
          alt={movie.original_title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy" // Optimasi performa agar gambar di-load saat di-scroll saja
        />
        
        {/* Overlay gradasi tipis di atas gambar saat di-hover (opsional, bikin kesan premium) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* 3. Area Teks/Judul */}
      <div className="px-1 space-y-1">
        <h3 className="text-sm font-semibold tracking-wide text-slate-200 line-clamp-1 transition-colors duration-200 group-hover:text-white">
          {movie.original_title}
        </h3>
        
        {/* Jika komponen Label bawaanmu mau tetap dipakai, bungkus seperti ini */}
        <div className="text-xs text-slate-400 font-medium">
          <Label>{movie.release_date ? movie.release_date.split("-")[0] : "Movie"}</Label>
        </div>
      </div>
    </div>
  );
};

export default MoviesComponent;