import { useState } from 'react';
import IDEContainer from './components/IDEContainer';
import Sidebar from './components/Sidebar';
import EditorWindow from './components/EditorWindow';
import TerminalFooter from './components/TerminalFooter';
import RenderedPortfolio from './components/RenderedPortfolio';

function App() {
  const [activeFile, setActiveFile] = useState('home.json');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <IDEContainer toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}>
      {/* Mobile Sidebar Backdrop (Click to close) */}
      {isSidebarOpen && (
        <div 
          className="md:hidden absolute inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <Sidebar 
        activeFile={activeFile} 
        setActiveFile={(file) => {
          setActiveFile(file);
          setIsSidebarOpen(false); // Auto-close sidebar on mobile after selection
        }} 
        isOpen={isSidebarOpen} 
      />
      <div className={`flex-1 flex flex-col min-w-0 ${isPreviewOpen ? 'border-r border-white/10 hidden lg:flex' : ''}`}>
        <EditorWindow 
          activeFile={activeFile} 
          setActiveFile={setActiveFile} 
          isPreviewOpen={isPreviewOpen} 
          setIsPreviewOpen={setIsPreviewOpen} 
        />
        <TerminalFooter />
      </div>
      
      {isPreviewOpen && (
        <div className="w-full lg:w-1/2 flex flex-col min-w-0 h-full animate-in slide-in-from-right-8 duration-300">
          <RenderedPortfolio onClose={() => setIsPreviewOpen(false)} />
        </div>
      )}
    </IDEContainer>
  );
}

export default App;
