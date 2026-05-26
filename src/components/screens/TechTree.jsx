import { useState } from 'react';

const SKILLS = [
  { 
    id: 'frontend', 
    label: 'Frontend Magic', 
    color: 'neon-green',
    hex: '#39ff14',
    items: [
      { name: 'React', desc: 'Building dynamic SPAs and component architectures.' },
      { name: 'Next.js', desc: 'Server-side rendering and full-stack React.' },
      { name: 'Tailwind CSS', desc: 'Rapid UI development with utility classes.' },
    ] 
  },
  { 
    id: 'backend', 
    label: 'Backend Alchemy', 
    color: 'cyber-pink',
    hex: '#ff007f',
    items: [
      { name: 'Node.js', desc: 'Asynchronous event-driven JavaScript runtime.' },
      { name: 'Express', desc: 'Fast, unopinionated, minimalist web framework.' },
      { name: 'MongoDB', desc: 'NoSQL database for flexible schema design.' },
    ] 
  },
  { 
    id: 'hardware', 
    label: 'Hardware/IoT', 
    color: 'term-amber',
    hex: '#ffb000',
    items: [
      { name: 'Arduino', desc: 'Microcontroller programming in C/C++.' },
      { name: 'ESP32', desc: 'IoT applications with Wi-Fi and Bluetooth.' },
      { name: 'Raspberry Pi', desc: 'Linux-based single-board computing.' },
    ] 
  },
];

export default function TechTree() {
  const [hoveredNode, setHoveredNode] = useState(null);

  return (
    <div className="h-full flex flex-col relative">
      <h3 className="text-2xl font-press-start text-neon-green mb-6 text-glow border-b border-neon-green/30 pb-2">
        [TECH_TREE]
      </h3>

      <div className="flex-1 overflow-y-auto pr-2 pb-24 relative">
        <div className="grid grid-cols-1 gap-12 relative z-10">
          {SKILLS.map((category) => (
            <div key={category.id} className="relative">
              {/* Category Node */}
              <div className={`inline-block border-2 px-4 py-2 mb-6 font-bold text-lg bg-black/80
                ${category.color === 'neon-green' ? 'border-neon-green text-neon-green shadow-[0_0_15px_rgba(57,255,20,0.5)]' : 
                  category.color === 'cyber-pink' ? 'border-cyber-pink text-cyber-pink shadow-[0_0_15px_rgba(255,0,127,0.5)]' : 
                  'border-term-amber text-term-amber shadow-[0_0_15px_rgba(255,176,0,0.5)]'
                }`}
              >
                {category.label}
              </div>

              {/* Connecting Line (Vertical) */}
              <div className={`absolute left-8 top-10 bottom-[-3rem] w-1 border-l-2 border-dashed
                ${category.color === 'neon-green' ? 'border-neon-green/50' : 
                  category.color === 'cyber-pink' ? 'border-cyber-pink/50' : 
                  'border-term-amber/50'
                } z-0`}
              ></div>

              {/* Sub Nodes */}
              <div className="pl-16 space-y-4 relative z-10">
                {category.items.map((item) => (
                  <div 
                    key={item.name} 
                    className="relative group cursor-help"
                    onMouseEnter={() => setHoveredNode(item)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    {/* Horizontal Branch Line */}
                    <div className={`absolute -left-8 top-1/2 w-8 border-b-2 border-dashed
                      ${category.color === 'neon-green' ? 'border-neon-green/50' : 
                        category.color === 'cyber-pink' ? 'border-cyber-pink/50' : 
                        'border-term-amber/50'
                      }`}
                    ></div>
                    
                    <div className={`inline-block border px-3 py-1 bg-black/60 transition-all duration-300
                      ${category.color === 'neon-green' ? 'border-neon-green/50 text-neon-green/80 group-hover:border-neon-green group-hover:text-neon-green group-hover:shadow-[0_0_10px_rgba(57,255,20,0.8)]' : 
                        category.color === 'cyber-pink' ? 'border-cyber-pink/50 text-cyber-pink/80 group-hover:border-cyber-pink group-hover:text-cyber-pink group-hover:shadow-[0_0_10px_rgba(255,0,127,0.8)]' : 
                        'border-term-amber/50 text-term-amber/80 group-hover:border-term-amber group-hover:text-term-amber group-hover:shadow-[0_0_10px_rgba(255,176,0,0.8)]'
                      }`}
                    >
                      {item.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Tooltip fixed at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 border-t-2 border-neon-green/40 bg-black/90 p-4 flex items-center justify-center text-center">
        {hoveredNode ? (
          <div>
            <div className="text-xl font-bold mb-1 text-glow">{hoveredNode.name}</div>
            <div className="text-sm opacity-80">{hoveredNode.desc}</div>
          </div>
        ) : (
          <div className="text-neon-green/50 italic animate-pulse">
            Hover over a node to scan tech data...
          </div>
        )}
      </div>
    </div>
  );
}
