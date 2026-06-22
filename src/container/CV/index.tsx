const Index = () => {
  // Data dummy untuk Skills agar kodenya rapi, tinggal kamu tambah/kurang sendiri
  const skills = ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "REST API", "Git"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100 px-6 py-12 md:px-16 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* ================= HEADER SECTION ================= */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 pb-8">
          <div className="space-y-2">
            {/* Ganti dengan namamu */}
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Ratstsan Nur Akmal Adiwijaya</h1>
            {/* Ganti dengan role-mu */}
            <p className="text-xl text-indigo-400 font-medium">Software Developer</p>
            <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
              Saya adalah seorang developer yang berfokus pada pembangunan aplikasi web yang efisien, 
              responsif, dan memiliki antarmuka pengguna yang modern. Suka belajar hal baru secara konsisten.
            </p>
          </div>
          
          {/* Info Kontak */}
          <div className="flex flex-col space-y-2 text-sm text-slate-400 w-full md:w-auto bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <span className="flex items-center gap-2">📧 aratstsan@gmail.com</span>
            <span className="flex items-center gap-2">📱 +62 812 3456 789</span>
            <span className="flex items-center gap-2">📍 Jakarta, Indonesia</span>
          </div>
        </header>

        {/* ================= WORK EXPERIENCE ================= */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3">
            <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
            <h2 className="text-2xl font-bold text-white tracking-tight">Work Experience</h2>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-slate-800">
            
            {/* Pengalaman 1 */}
            <div className="relative pl-8 group">
              {/* Dot Penanda Timeline */}
              <div className="absolute left-1.5 top-2 w-3 h-3 rounded-full bg-slate-800 border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors" />
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1 mb-2">
                <h3 className="text-lg font-bold text-slate-200">Frontend Developer</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  2022 - Present
                </span>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-2">PT Indivara Group</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                Mengerjakan pengembangan 3 aplikasi Wealth Management System menggunakan React dan Tailwind CSS. 
                Mengoptimalkan performa halaman serta memastikan komponen dapat digunakan kembali (*reusable*).
              </p>
            </div>

            {/* Pengalaman 2 */}
            <div className="relative pl-8 group">
              <div className="absolute left-1.5 top-2 w-3 h-3 rounded-full bg-slate-800 border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors" />
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1 mb-2">
                <h3 className="text-lg font-bold text-slate-200">Backend Developer</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-400 border border-slate-700">
                  2020 - 2022
                </span>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-2">PT Suka Group</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                Bertanggung jawab dalam merancang REST API untuk Distribution Management System. 
                Mengelola integrasi database dan memastikan keamanan serta kecepatan respons server.
              </p>
            </div>

          </div>
        </section>

        {/* ================= SKILLS SECTION ================= */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
            <h2 className="text-2xl font-bold text-white tracking-tight">Skills & Technologies</h2>
          </div>
          {/* Badge-style skills list */}
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill, index) => (
              <span 
                key={index} 
                className="text-sm bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-slate-300 font-medium hover:border-emerald-500/50 hover:text-white transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>  

        {/* ================= EDUCATION SECTION ================= */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
            <h2 className="text-2xl font-bold text-white tracking-tight">Education</h2>
          </div>
          
          <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-slate-200">Teknik Komputer (S1)</h3>
              <p className="text-sm text-slate-400">Universitas Diponegoro</p>
            </div>
            <span className="text-sm text-slate-500 font-medium">Lulus: 2025</span>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Index;