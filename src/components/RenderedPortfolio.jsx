import { Globe, ExternalLink, Mail, Award, BookOpen, Briefcase } from 'lucide-react';
import { fileSystem } from '../data/filesystem';
import { X } from 'lucide-react';

export default function RenderedPortfolio({ onClose, isMobileView }) {
  // Parse data securely for the preview
  const homeData = JSON.parse(fileSystem['home.json'].content);

  // Quick extraction of projects string for rendering logic
  const projectsData = [
    { 
      name: 'DermalScan – AI Skin Disease', 
      tech: ['TensorFlow', 'Python', 'React'],
      description: 'Developed an AI application to classify skin conditions using a CNN model. Implemented image preprocessing and built a functional interface for real-time diagnostic feedback.'
    },
    { 
      name: 'AI Ticket Classification', 
      tech: ['NLP', 'DistilBERT', 'SQL'],
      description: 'Automated support ticket categorization using NLP. Fine-tuned DistilBERT and RNN models to categorize tickets by intent and sentiment, improving operational efficiency.'
    }
  ];

  return (
    <div className={`flex flex-col h-full bg-[#0a0a0f] text-slate-200 relative z-50 ${isMobileView ? 'w-full' : 'border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]'}`}>
      {/* Browser Bar */}
      {!isMobileView && (
        <div className="h-10 bg-[#16161e] border-b border-white/10 flex items-center px-4 justify-between shrink-0">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-sans bg-black/40 px-3 py-1.5 rounded-md shadow-inner w-full max-w-sm border border-white/5">
            <Globe size={12} className="text-indigo-400" /> raahul.dev
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-md text-slate-400 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto relative font-sans hide-scrollbar">
        
        {/* Background glow effects */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-3xl mx-auto space-y-20 p-8 md:p-12 pb-24 relative z-10">
          
          {/* Hero Section */}
          <section className="text-center space-y-6 pt-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-semibold tracking-wide backdrop-blur-md">
              🏆 {homeData.status}
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 pb-2">
              {homeData.identity}
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light tracking-wide max-w-2xl mx-auto">
              {homeData.title}
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-6">
               {homeData.stack.map(s => (
                 <span key={s} className="px-4 py-1.5 bg-white/5 border border-white/10 text-slate-300 rounded-full text-sm font-medium hover:bg-white/10 transition-colors cursor-default">
                   {s}
                 </span>
               ))}
            </div>
            <p className="text-slate-400 max-w-xl mx-auto pt-8 leading-relaxed text-lg">
              {homeData.bio}
            </p>
          </section>

          {/* Projects Section */}
          <section className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Featured Work
              </h2>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent"></div>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              {projectsData.map((project, idx) => (
                <div key={idx} className="group relative p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] overflow-hidden flex flex-col">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                      <a href="#" className="text-slate-400 hover:text-white transition-colors shrink-0 ml-4"><ExternalLink size={18} /></a>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider bg-indigo-500/10 px-2 py-1 rounded-md border border-indigo-500/20">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Experience */}
          <section className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Education */}
              <div className="p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="text-fuchsia-400" size={24} />
                  <h3 className="text-xl font-bold text-white">Education</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-semibold">B-Tech, Computer Science</h4>
                    <p className="text-slate-400 text-sm mt-1">Malla Reddy University • 2023–2027</p>
                    <p className="text-indigo-300 text-xs font-bold mt-2">CGPA: 8.93 / 10.0</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Senior Secondary Education</h4>
                    <p className="text-slate-400 text-sm mt-1">SRI GURU Junior College • 2021–2023</p>
                    <p className="text-indigo-300 text-xs font-bold mt-2">Score: 95%</p>
                  </div>
                </div>
              </div>

              {/* Experience / Certs */}
              <div className="p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="text-indigo-400" size={24} />
                  <h3 className="text-xl font-bold text-white">Experience</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-semibold">AI & Software Dev Intern</h4>
                    <p className="text-slate-400 text-sm mt-1">Infosys Springboard</p>
                    <p className="text-slate-400 text-sm mt-2 leading-relaxed">Collaborated in a virtual environment to develop and deploy 'DermalScan' integrating Deep Learning models.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-indigo-300 text-sm font-semibold">
                      <Award size={16} /> Certifications
                    </div>
                    <ul className="text-slate-400 text-xs mt-3 space-y-2">
                      <li>• Infosys - Prompt Engineering</li>
                      <li>• Accenture - Software Eng. Virtual Exp</li>
                      <li>• Cambridge - B2 Level English</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="relative overflow-hidden rounded-3xl p-10 text-center animate-in fade-in zoom-in-95 duration-1000 delay-500 border border-white/10 group hover:border-indigo-500/50 transition-colors">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-fuchsia-600/20 backdrop-blur-xl group-hover:from-indigo-600/30 group-hover:to-fuchsia-600/30 transition-all duration-500"></div>
            
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl font-bold text-white">Establish Connection</h2>
              <p className="text-indigo-200 text-lg max-w-md mx-auto">{homeData.email} • {homeData.phone}</p>
              <button 
                onClick={() => window.open('https://www.linkedin.com/in/raahul-bale-ns012617/', '_blank')}
                className="mt-4 px-8 py-4 bg-white text-indigo-900 font-bold rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
              >
                <Mail size={18} /> Contact via LinkedIn
              </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
