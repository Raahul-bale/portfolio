export default function IDEContainer({ children, toggleSidebar }) {
  return (
    <div className="flex justify-center items-center h-screen bg-[#11111b] p-0 md:p-4 lg:p-8">
      <div className="w-full h-full max-w-7xl bg-[#1a1b26] rounded-none md:rounded-xl shadow-2xl flex flex-col overflow-hidden border border-white/10 relative">
        
        {/* IDE Window Controls (Mac style) */}
        <div className="h-8 bg-[#16161e] border-b border-white/10 flex items-center px-4 justify-between shrink-0">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f7768e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#e0af68]"></div>
            <div className="w-3 h-3 rounded-full bg-[#9ece6a]"></div>
          </div>
          <div className="text-xs text-[#565f89] font-mono font-bold flex gap-3 md:gap-4">
            <span className="hidden sm:inline">📁 raahul-workspace</span>
            <span onClick={toggleSidebar} className="block md:hidden cursor-pointer hover:text-[#c0caf5] transition-colors">[📂 Files]</span>
            <span className="hidden sm:inline cursor-pointer hover:text-[#c0caf5] transition-colors">[🔍 Search]</span>
            <span className="cursor-pointer hover:text-[#c0caf5] transition-colors">[⚙️ Settings]</span>
          </div>
        </div>

        {/* IDE Body */}
        <div className="flex-1 flex overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
