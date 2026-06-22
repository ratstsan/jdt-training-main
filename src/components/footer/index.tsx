const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 px-6 py-8 md:px-12 text-slate-500 text-sm font-sans">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Sisi Kiri: Hak Cipta */}
        <div className="tracking-wide text-center sm:text-left">
          Copyright © {new Date().getFullYear()}{" "}
          <span className="text-slate-400 font-medium">NETFLOX</span>. All rights reserved.
        </div>
        
        {/* Sisi Kanan: Teks Tambahan/Links (Bikin web kerasa profesional) */}
        <div className="flex items-center space-x-6 text-xs font-medium text-slate-400">
          <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;