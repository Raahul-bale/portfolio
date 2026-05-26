import { useState, useEffect } from 'react';
import IDEContainer from './components/IDEContainer';
import Sidebar from './components/Sidebar';
import EditorWindow from './components/EditorWindow';
import TerminalFooter from './components/TerminalFooter';
import RenderedPortfolio from './components/RenderedPortfolio';

function App() {
  const [activeFile, setActiveFile] = useState('home.json');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024); // Breakpoint for IDE vs Mobile
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Dedicated Mobile Version: Skip the complex IDE and show the beautiful portfolio
  if (isMobile) {
    return (
      <div className="h-screen w-full bg-[#0a0a0f]">
        <RenderedPortfolio onClose={() => {}} isMobileView={true} />
      </div>
    );
  }

  return (
    <IDEContainer>
      <Sidebar activeFile={activeFile} setActiveFile={setActiveFile} />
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
