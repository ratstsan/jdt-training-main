import { useToken } from "../../hooks/useToken";
import { useNavigate } from "react-router"; // Opsional: jika ingin logonya bisa di-klik untuk ke Home

const Header = () => {
  const { logout } = useToken();
  const navigate = useNavigate();

  return (
    // Sticky header dengan backdrop blur agar saat di-scroll konten di bawahnya terlihat estetik
    <header className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-6 py-4 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Sisi Kiri: Logo/Nama Aplikasi */}
        <div 
          onClick={() => navigate("/")} 
          className="flex items-center space-x-2 cursor-pointer select-none group"
        >
          <span className="text-xl font-black tracking-wider bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent group-hover:from-red-500 group-hover:to-amber-400 transition-all">
            NETFLOX
          </span>
          <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-red-600/10 text-red-500 border border-red-500/20">
            PRO
          </span>
        </div>

        {/* Sisi Kanan: Tombol Logout Premium */}
        <div>
          <button 
            onClick={logout} 
            className="text-sm font-semibold text-slate-300 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300 shadow-lg shadow-black/20 cursor-pointer"
          >
            Logout
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;