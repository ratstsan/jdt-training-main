const Index = ({
  title,
  desc,
  index,
}: {
  title: string;
  desc: string;
  index: number;
}) => {
  // Cek apakah index genap untuk menentukan tema warna (Dark vs Light)
  const isEven = index % 2 === 0;

  return (
    <div
      className={`w-72 h-72 p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
        ${
          isEven
            ? "bg-slate-900 text-slate-100 shadow-md shadow-slate-950/20"
            : "bg-white text-slate-800 border border-slate-100 shadow-sm"
        }`}
    >
      {/* Bagian Atas: Judul */}
      <div className="space-y-3">
        <h4 className="text-xl font-bold tracking-tight leading-snug">
          {title}
        </h4>
        {/* Garis pembatas yang posisinya estetik di kiri, bukan di tengah */}
        <hr className={`w-8 h-[2px] border-none rounded-full ${isEven ? "bg-blue-500" : "bg-blue-600"}`} />
      </div>

      {/* Bagian Bawah: Deskripsi */}
      <div className="flex-1 mt-4 overflow-y-auto scrollbar-hide">
        <p className={`text-sm leading-relaxed ${isEven ? "text-slate-400" : "text-slate-600"}`}>
          {desc}
        </p>
      </div>
    </div>
  );
};

export default Index;