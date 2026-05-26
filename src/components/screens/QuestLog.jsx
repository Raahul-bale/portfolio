const projects = [
  {
    id: 1,
    title: "Project: DermalScan",
    description: "AI-powered dermatological analysis tool for early detection.",
    difficulty: 4,
    tech: ["React", "Node.js", "TensorFlow"],
    github: "#",
    live: "#"
  },
  {
    id: 2,
    title: "Project: File Hider",
    description: "Steganography tool for embedding hidden data inside images.",
    difficulty: 3,
    tech: ["Python", "Cryptography"],
    github: "#",
    live: "#"
  },
  {
    id: 3,
    title: "Project: Cognera Backend",
    description: "Scalable microservices architecture for data processing.",
    difficulty: 5,
    tech: ["Express", "MongoDB", "Docker"],
    github: "#",
    live: "#"
  }
];

const renderStars = (count) => {
  return "⭐".repeat(count) + "☆".repeat(5 - count);
};

export default function QuestLog() {
  return (
    <div className="h-full flex flex-col">
      <h3 className="text-2xl font-press-start text-term-amber mb-6 text-glow border-b border-term-amber/30 pb-2">
        [QUEST_LOG]
      </h3>

      <div className="space-y-6 overflow-y-auto pr-2">
        {projects.map((proj) => (
          <div key={proj.id} className="border-2 border-neon-green/40 bg-black/50 p-4 rounded-lg relative overflow-hidden group hover:border-neon-green transition-colors">
            {/* Scanline overlay for cards */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,20,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <h4 className="text-xl font-bold text-cyber-pink mb-2 group-hover:text-glow">{proj.title}</h4>
            <p className="mb-4 text-neon-green/80">{proj.description}</p>
            
            <div className="flex flex-wrap gap-4 items-center mb-4 text-sm">
              <span className="text-term-amber">Difficulty: <span className="tracking-widest">{renderStars(proj.difficulty)}</span></span>
              <div className="flex gap-2">
                {proj.tech.map(t => (
                  <span key={t} className="bg-neon-green/20 px-2 py-1 border border-neon-green/30 text-xs">{t}</span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 border-t border-neon-green/20 pt-4 mt-2">
              <a href={proj.github} className="flex items-center gap-2 px-4 py-2 bg-cyber-black border border-neon-green text-neon-green hover:bg-neon-green hover:text-cyber-black transition-colors text-sm font-bold shadow-[0_0_10px_rgba(57,255,20,0.2)]">
                [ VIEW CODE ]
              </a>
              <a href={proj.live} className="flex items-center gap-2 px-4 py-2 bg-cyber-black border border-cyber-pink text-cyber-pink hover:bg-cyber-pink hover:text-cyber-black transition-colors text-sm font-bold shadow-[0_0_10px_rgba(255,0,127,0.2)]">
                [ LAUNCH LIVE SITE ]
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
