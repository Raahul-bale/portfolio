import { ChevronDown, Folder, FileJson, FileCode2, FileType2, FileText, FileBadge } from 'lucide-react';
import { fileSystem } from '../data/filesystem';

const getIcon = (filename) => {
  if (filename.endsWith('.json')) return <FileJson size={16} className="text-[#e0af68]" />;
  if (filename.endsWith('.js')) return <FileCode2 size={16} className="text-[#e0af68]" />;
  if (filename.endsWith('.ts')) return <FileType2 size={16} className="text-[#7aa2f7]" />;
  if (filename.endsWith('.md')) return <FileText size={16} className="text-[#c0caf5]" />;
  return <FileBadge size={16} className="text-[#bb9af7]" />;
};

export default function Sidebar({ activeFile, setActiveFile, isOpen }) {
  const files = Object.keys(fileSystem);

  return (
    <div className={`w-64 bg-[#16161e] border-r border-white/10 flex-col select-none shrink-0 ${isOpen ? 'flex absolute inset-y-0 left-0 z-50 h-full shadow-[50px_0_100px_rgba(0,0,0,0.8)]' : 'hidden'} md:relative md:flex`}>
      <div className="p-4 text-xs font-bold text-[#565f89] tracking-wider">EXPLORER</div>
      
      <div className="flex flex-col">
        <div className="flex items-center px-2 py-1 text-sm font-bold text-[#c0caf5] cursor-pointer hover:bg-white/5">
          <ChevronDown size={16} className="mr-1" />
          <Folder size={16} className="mr-2 text-[#7aa2f7]" />
          <span>SRC</span>
        </div>
        
        <div className="flex flex-col pl-6">
          {files.map((filename) => (
            <button
              key={filename}
              onClick={() => setActiveFile(filename)}
              className={`flex items-center text-left px-2 py-1 text-sm transition-colors ${
                activeFile === filename 
                  ? 'bg-[#292e42] text-[#c0caf5]' 
                  : 'text-[#565f89] hover:text-[#c0caf5] hover:bg-white/5'
              }`}
            >
              {getIcon(filename)}
              <span className="ml-2">{filename}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col mt-4">
        <div className="flex items-center px-2 py-1 text-sm font-bold text-[#565f89] cursor-pointer hover:bg-white/5">
          <ChevronDown size={16} className="mr-1 -rotate-90" />
          <Folder size={16} className="mr-2 text-[#565f89]" />
          <span>DEPENDENCIES</span>
        </div>
      </div>
    </div>
  );
}
