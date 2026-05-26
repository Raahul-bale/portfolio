export default function CRTContainer({ children }) {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-cyber-black text-neon-green font-share-tech selection:bg-neon-green selection:text-cyber-black">
      {/* Scanline Effect */}
      <div className="crt-overlay pointer-events-none absolute inset-0 z-50 mix-blend-overlay"></div>
      
      {/* Vignette Shadow */}
      <div className="crt-vignette pointer-events-none absolute inset-0 z-40"></div>
      
      {/* The Monitor Bezel (Glowing border) */}
      <div className="relative z-10 w-full h-full p-4 md:p-8">
        <div className="w-full h-full border-2 border-neon-green/40 rounded-xl md:rounded-3xl border-glow flex flex-col p-4 md:p-6 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
