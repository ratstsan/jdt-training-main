import { useNavigate } from "react-router"; // 1. Import useNavigate

const Index = () => {
  const navigate = useNavigate(); // 2. Inisialisasi hook navigate
  
  // Data Skills asli kamu (Software Developer)
  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "REST API",
    "Git",
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans p-8 md:p-16 leading-relaxed">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* ================= BUTTON BACK ================= */}
        <div className="flex justify-start">
          <button
            onClick={() => navigate(-1)} // Menuju 1 halaman sebelumnya
            className="group flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors cursor-pointer"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> 
            Back to previous page
          </button>
        </div>

        {/* ================= HEADER SECTION ================= */}
        <header className="border-b-2 border-gray-900 pb-8 space-y-3">
          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2">
            <h1 className="text-5xl font-extrabold tracking-tight text-black">
              Ratstsan Nur Akmal Adiwijaya
            </h1>
            <div className="flex flex-col items-start md:items-end text-sm text-gray-700 font-medium space-y-1">
              <span>Ratstsan.adiwijaya@email.com</span>
              <span>+62 812 3456 789</span>
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
          <p className="text-xl font-bold uppercase tracking-wide text-gray-800">
            Software Developer
          </p>
        </header>

        {/* ATS Resume for Experienced Professionals */}
        <div className="text-3xl font-bold text-black border-b border-gray-900 pb-2">
          ATS Resume for Experienced Professionals
        </div>

        {/* ================= CONTACT INFORMATION ================= */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-black tracking-tight border-b border-gray-900 pb-1">
            Contact Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-base text-gray-800">
            <p>
              <span className="font-bold">Email:</span> Ratstsan.adiwijaya@email.com
            </p>
            <p>
              <span className="font-bold">Address:</span> Jakarta, Indonesia
            </p>
            <p>
              <span className="font-bold">Phone:</span> +62 812 3456 789
            </p>
          </div>
        </section>

        {/* ================= PROFESSIONAL SUMMARY ================= */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-black tracking-tight border-b border-gray-900 pb-1">
            Professional Summary
          </h2>
          <p className="text-base text-gray-800 leading-relaxed">
            Software Developer yang berpengalaman dengan keahlian mendalam dalam membangun aplikasi web yang efisien, responsif, dan memiliki antarmuka pengguna modern. Memiliki rekam jejak yang terbukti dalam merancang solusi perangkat lunak yang kompleks, mengoptimalkan kinerja aplikasi, dan memberikan hasil yang terukur. Terampil dalam memanfaatkan wawasan berbasis data untuk mengoptimalkan kinerja pengembangan dan mencapai tujuan organisasi. Suka belajar hal baru secara konsisten.
          </p>
        </section>

        {/* ================= CORE COMPETENCIES ================= */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-black tracking-tight border-b border-gray-900 pb-1">
            Core Competencies
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 list-disc pl-5 text-base text-gray-800">
            {skills.map((skill, index) => (
              <li key={index} className="font-semibold">{skill}</li>
            ))}
          </ul>
        </section>

        {/* ================= PROFESSIONAL EXPERIENCE ================= */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-black tracking-tight border-b border-gray-900 pb-1">
            Professional Experience
          </h2>

          <div className="space-y-8">
            {/* Pengalaman 1 */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-baseline gap-2">
                <div className="space-y-0.5">
                  <h3 className="text-xl font-bold text-black">
                    Frontend Developer
                  </h3>
                  <p className="text-base font-semibold text-gray-800">
                    PT Indivara Group | Jakarta, Indonesia
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-800 shrink-0">
                  2022 - Present
                </span>
              </div>
              <ul className="list-disc pl-5 text-base text-gray-800 leading-relaxed space-y-1">
                <li>
                  Developed and executed comprehensive digital marketing strategies, resulting in a significant increase in lead generation and conversion rates.
                </li>
                <li>
                  Managed PPC campaigns across various platforms, achieving a notable improvement in ROI through strategic bid adjustments and ad copy optimization.
                </li>
              </ul>
            </div>

            {/* Pengalaman 2 */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-baseline gap-2">
                <div className="space-y-0.5">
                  <h3 className="text-xl font-bold text-black">
                    Backend Developer
                  </h3>
                  <p className="text-base font-semibold text-gray-800">
                    PT Suka Group | Jakarta, Indonesia
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-800 shrink-0">
                  2020 - 2022
                </span>
              </div>
              <ul className="list-disc pl-5 text-base text-gray-800 leading-relaxed space-y-1">
                <li>
                  Oversee content creation and social media management, expanding brand visibility and cultivating a loyal online community.
                </li>
                <li>
                  Analyzed marketing data and generated performance reports, providing valuable insights to drive data-informed decision-making.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-black tracking-tight border-b border-gray-900 pb-1">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-baseline gap-2">
            <div className="space-y-0.5">
              <h3 className="text-lg font-bold text-black">
                Teknik Komputer (S1)
              </h3>
              <p className="text-base font-semibold text-gray-800">
                Universitas Diponegoro | Semarang, Indonesia
              </p>
            </div>
            <span className="text-sm font-semibold text-gray-800 shrink-0">
              Lulus: 2025
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;