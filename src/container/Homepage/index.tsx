import Box from "../../components/box";
import { useNavigate } from "react-router";
import Button from "../../components/button";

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
    // Pembungkus Utama: Dark mode mewah, padding lega, dan jarak vertikal antar-bagian pas
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12 md:px-16 max-w-6xl mx-auto space-y-12 font-sans">
      
      {/* SECTION 1: EXPERIENCE */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-white">Work Experience</h2>
          <p className="text-sm text-slate-400">Perjalanan karier dan proyek yang pernah saya tangani.</p>
        </div>

        {/* Mengubah flex-row menjadi grid responsif. Di HP berjejer ke bawah, di desktop otomatis ke samping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {Experience.map((el, index) => {
            return (
              <div key={index} className="w-full">
                <Box title={el.title} desc={el.desc} index={index} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Garis pembatas tipis antar-section */}
      <hr className="border-slate-800" />

      {/* SECTION 2: NAVIGATION */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-white">Quick Navigation</h2>
          <p className="text-sm text-slate-400">Pindah ke halaman lain untuk melihat detail proyek.</p>
        </div>

        {/* Tombol-tombol diatur rapi berjejer ke samping (flex-row) kalau di layar gede, dan ada gap pas */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-2xl">
          {/* Kita bungkus button bawaanmu ke dalam div kecil bertata-letak modern jika diperlukan, 
              atau langsung manfaatkan fungsionalitas komponen Button-mu */}
          <div className="flex-1 transition-transform duration-200 hover:-translate-y-0.5">
            <Button
              onClick={() => movePage("/cv-page")}
              content="📄 View My CV"
            />
          </div>
          <div className="flex-1 transition-transform duration-200 hover:-translate-y-0.5">
            <Button
              onClick={() => movePage("movie-page", "ini dari homepage")}
              content="🎬 Explore Movies"
            />
          </div>
          <div className="flex-1 transition-transform duration-200 hover:-translate-y-0.5">
            <Button
              onClick={() => movePage("movies-page/1222", "ini dari homepage")}
              content="🔍 Movie Detail"
            />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Index;