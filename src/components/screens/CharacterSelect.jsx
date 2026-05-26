export default function CharacterSelect() {
  return (
    <div className="h-full flex flex-col">
      <h3 className="text-2xl font-press-start text-cyber-pink mb-6 text-glow border-b border-cyber-pink/30 pb-2">
        [PROFILE_INQUIRY]
      </h3>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Pixel Art Avatar Placeholder */}
        <div className="w-48 h-48 border-4 border-neon-green border-glow bg-black p-2 flex flex-col justify-center items-center shrink-0">
          <div className="text-neon-green/50 text-sm text-center">
            [ PIXEL ]<br/>
            [  ART  ]<br/>
            [ AVATAR]
          </div>
        </div>

        {/* Profile Stats */}
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
            <div>
              <span className="text-term-amber">NAME:</span> B. Raahul
            </div>
            <div>
              <span className="text-term-amber">CLASS:</span> MERN Developer
            </div>
            <div>
              <span className="text-term-amber">SUB-CLASS:</span> Cybersecurity
            </div>
            <div>
              <span className="text-term-amber">FACTION:</span> Cognera Data Labs
            </div>
          </div>

          <div className="flex gap-4 mt-6 text-xl font-bold bg-neon-green/10 p-4 border border-neon-green/30">
            <div className="text-neon-green text-glow">[ HP: 99/99 ]</div>
            <div className="text-cyber-pink text-glow">[ MP: 85/85 ]</div>
          </div>

          <div className="mt-8 border-l-4 border-term-amber pl-4 italic text-lg leading-relaxed text-neon-green/90">
            "A passion-driven developer building scalable web applications and breaking down complex system architectures."
          </div>
        </div>
      </div>
    </div>
  );
}
