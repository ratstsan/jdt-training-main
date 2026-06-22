import Box from "../../components/box";
import { useNavigate } from "react-router";

const Index = () => {
  const navigate = useNavigate();

  const Experience = [
    {
      title: "PT Indivara Group",
      desc: "Frontend Developer yang mengerjakan 3 Aplikasi Wealth Management System",
    },
    {
      title: "PT Suka Group",
      desc: "Backend Developer yang mengerjakan 3 Aplikasi Distribution Management System",
    },
  ];

  const movePage = (url: string, state?: string) => {
    navigate(url, {
      state: state,
    });
  };

  return (
    // 1. PERBAIKAN UTAMA: Div ini memanjang penuh 100% layar tanpa batas max-w
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      
      {/* 2. PEMBUNGKUS KONTEN: Di sinilah kita batasi lebarnya agar rapi di tengah */}
      <div className="max-w-6xl mx-auto px-6 py-12 md:px-8 space-y-16">
        
        {/* ================= HEADER SECTION ================= */}
        {/* SECTION 2: NAVIGATION */}
        <section className="space-y-8">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-white">Quick Navigation</h2>
            <p className="text-sm text-slate-400">Pindah ke halaman lain untuk melihat detail proyek.</p>
          </div>

          {/* Grid Navigasi Anjay */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            
            {/* CARD 1: VIEW CV */}
            <div 
              onClick={() => movePage("/cv-page")}
              className="group relative overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl p-8 cursor-pointer shadow-2xl transition-all duration-300 hover:border-indigo-500/50 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col h-full space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">📄</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                    Personal Profile
                  </h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed flex-grow">
                  Lihat resume lengkap, riwayat pengalaman kerja, dan daftar keahlian (*skills*) utama saya yang sudah terformat rapi untuk ATS.
                </p>
                <div className="text-xs font-semibold text-indigo-400 pt-3 group-hover:underline flex items-center gap-1.5">
                  View My CV <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>

            {/* CARD 2: EXPLORE MOVIES */}
            <div 
              onClick={() => movePage("movie-page", "ini dari homepage")}
              className="group relative overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl p-8 cursor-pointer shadow-2xl transition-all duration-300 hover:border-red-500/50 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col h-full space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">🎬</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-red-400 transition-colors">
                    Movie Discovery
                  </h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed flex-grow">
                  Jelajahi ribuan judul film populer, *now playing*, dan *top rated* langsung dari API TheMovieDB dengan antarmuka premium.
                </p>
                <div className="text-xs font-semibold text-red-400 pt-3 group-hover:underline flex items-center gap-1.5">
                  Start Exploring <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default Index;