import { useEffect, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markdown';
import 'prismjs/components/prism-bash';
import { Copy, Check, Play } from 'lucide-react';
import { fileSystem } from '../data/filesystem';
import ContactFormEditor from './ContactFormEditor';

export default function EditorWindow({ activeFile, setActiveFile, isPreviewOpen, setIsPreviewOpen }) {
  const [copied, setCopied] = useState(false);
  const fileData = fileSystem[activeFile];

  useEffect(() => {
    // Only highlight if it's not the interactive form
    if (!fileData.isForm) {
      Prism.highlightAll();
      
      // Make string links clickable by intercepting them
      // This is a hacky but effective way to make Prism-highlighted strings clickable
      const codeBlocks = document.querySelectorAll('.token.string');
      codeBlocks.forEach(block => {
        if (block.textContent.includes('http') || block.textContent.includes('vercel.app')) {
          block.classList.add('interactive-string');
          block.onclick = () => {
            const url = block.textContent.replace(/["']/g, '');
            if(url !== '#') window.open(url, '_blank');
          };
        }
      });
    }
  }, [activeFile, fileData.isForm]);

  const handleCopy = () => {
    navigator.clipboard.writeText(fileData.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#1a1b26]">
      {/* TABS (Mobile support: scrolls horizontally) */}
      <div className="flex bg-[#16161e] border-b border-white/10 h-10 overflow-x-auto hide-scrollbar">
        {Object.keys(fileSystem).map((filename) => (
          <button
            key={filename}
            onClick={() => setActiveFile(filename)}
            className={`flex items-center px-4 py-2 text-sm min-w-max outline-none border-t-2 transition-colors ${
              activeFile === filename 
                ? 'bg-[#1a1b26] text-[#7aa2f7] border-[#7aa2f7]' 
                : 'text-[#565f89] border-transparent hover:bg-[#1a1b26]/50'
            }`}
          >
            <span className="mr-2 opacity-70">{fileSystem[filename].icon}</span>
            {filename}
          </button>
        ))}
      </div>

      {/* TOOLBAR */}
      <div className="flex justify-between items-center px-4 py-2 border-b border-white/5 shrink-0">
        <div className="text-xs text-[#565f89] font-mono">src / {activeFile}</div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsPreviewOpen(!isPreviewOpen)}
            className={`flex items-center gap-1 px-3 py-1 text-xs rounded transition-colors font-mono outline-none ${
              isPreviewOpen 
                ? 'bg-[#f7768e]/10 text-[#f7768e] hover:bg-[#f7768e]/20' 
                : 'bg-[#9ece6a]/10 text-[#9ece6a] hover:bg-[#9ece6a]/20'
            }`}
          >
            <Play size={14} className={isPreviewOpen ? 'hidden' : 'block'} />
            <div className={isPreviewOpen ? 'block w-2 h-2 rounded-sm bg-[#f7768e]' : 'hidden'}></div>
            {isPreviewOpen ? 'Stop Server' : 'Run'}
          </button>
          
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-white/5 hover:bg-white/10 text-[#c0caf5] rounded transition-colors font-mono outline-none"
          >
            {copied ? <Check size={14} className="text-[#9ece6a]" /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy File'}
          </button>
        </div>
      </div>

      {/* CODE CANVAS */}
      <div className="flex-1 overflow-auto p-4 md:p-6 pb-20">
        {fileData.isForm ? (
          <ContactFormEditor template={fileData.content} />
        ) : (
          <pre className="!bg-transparent !m-0 !p-0">
            <code className={`language-${fileData.language} whitespace-pre-wrap`}>
              {fileData.content}
            </code>
          </pre>
        )}
      </div>
    </div>
  );
}
