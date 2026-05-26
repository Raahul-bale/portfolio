import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CharacterSelect from './screens/CharacterSelect';
import QuestLog from './screens/QuestLog';
import TechTree from './screens/TechTree';
import ArcadeGame from './screens/ArcadeGame';
import ContactTerminal from './screens/ContactTerminal';

const MENU_ITEMS = [
  { id: 'character', label: '1. CHARACTER SELECT', component: CharacterSelect },
  { id: 'quests', label: '2. QUEST LOG', component: QuestLog },
  { id: 'tech', label: '3. TECH TREE', component: TechTree },
  { id: 'arcade', label: '4. PLAY MINI-GAME', component: ArcadeGame },
  { id: 'contact', label: '5. ESTABLISH LINK', component: ContactTerminal },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('character');

  const ActiveComponent = MENU_ITEMS.find(item => item.id === activeTab)?.component || CharacterSelect;

  return (
    <div className="flex flex-col md:flex-row h-full w-full gap-4 md:gap-8">
      {/* Left Navigation Pane */}
      <div className="w-full md:w-1/3 lg:w-1/4 border-2 border-neon-green/30 p-4 rounded-xl flex flex-col bg-cyber-black/80 shadow-[inset_0_0_20px_rgba(57,255,20,0.1)] relative z-20">
        <h2 className="text-xl font-press-start text-term-amber mb-6 border-b-2 border-term-amber/50 pb-2 text-glow">
          [MAIN MENU]
        </h2>
        
        <nav className="flex flex-col space-y-4 font-share-tech text-lg">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-left p-2 transition-all duration-200 border-l-4 ${
                activeTab === item.id 
                  ? 'border-neon-green text-neon-green bg-neon-green/10 text-glow translate-x-2' 
                  : 'border-transparent text-neon-green/60 hover:text-neon-green hover:border-neon-green/50 hover:bg-neon-green/5'
              }`}
            >
              &gt; {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right Display Terminal */}
      <div className="flex-1 border-2 border-neon-green/30 p-4 md:p-6 rounded-xl bg-cyber-black/80 shadow-[inset_0_0_30px_rgba(57,255,20,0.15)] overflow-y-auto relative z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ ease: "steps(5)", duration: 0.3 }}
            className="h-full"
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
