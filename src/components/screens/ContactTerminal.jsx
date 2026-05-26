import { useState } from 'react';

export default function ContactTerminal() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-2xl font-press-start text-cyber-pink mb-6 text-glow border-b border-cyber-pink/30 pb-2">
        [ESTABLISH_LINK]
      </h3>

      <div className="flex-1 flex flex-col justify-between">
        <form onSubmit={handleSubmit} className="space-y-6 text-lg">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="text-neon-green min-w-[280px]">guest@portfolio:~$ enter_name: </label>
            <input 
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="bg-transparent border-b-2 border-neon-green/50 focus:border-neon-green outline-none text-term-amber flex-1 px-2 py-1"
              autoComplete="off"
              disabled={isSubmitting || submitted}
              autoFocus
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="text-neon-green min-w-[280px]">guest@portfolio:~$ enter_email: </label>
            <input 
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="bg-transparent border-b-2 border-neon-green/50 focus:border-neon-green outline-none text-term-amber flex-1 px-2 py-1"
              autoComplete="off"
              disabled={isSubmitting || submitted}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-neon-green">guest@portfolio:~$ type_transmission: </label>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="bg-black/50 border-2 border-neon-green/50 focus:border-neon-green outline-none text-term-amber w-full p-2 resize-none"
              disabled={isSubmitting || submitted}
            ></textarea>
          </div>

          {!submitted ? (
            <button 
              type="submit"
              disabled={isSubmitting}
              className="mt-4 px-6 py-2 border-2 border-cyber-pink text-cyber-pink font-bold hover:bg-cyber-pink hover:text-black transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'TRANSMITTING...' : 'EXECUTE_SEND'}
            </button>
          ) : (
            <div className="mt-4 text-neon-green font-bold animate-pulse text-xl">
              TRANSMISSION SUCCESSFUL. CONNECTION TERMINATED.
            </div>
          )}
        </form>

        <div className="mt-12">
          <div className="text-neon-green mb-4">Available Networks:</div>
          <div className="flex gap-4">
            {/* Retro floppy disk / button style links */}
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex-1 max-w-[150px] border-2 border-neon-green bg-black p-3 text-center hover:bg-neon-green hover:text-black transition-colors font-bold shadow-[0_0_15px_rgba(57,255,20,0.3)]">
              [ GITHUB ]
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex-1 max-w-[150px] border-2 border-term-amber bg-black p-3 text-center hover:bg-term-amber hover:text-black transition-colors font-bold shadow-[0_0_15px_rgba(255,176,0,0.3)]">
              [ LINKEDIN ]
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="flex-1 max-w-[150px] border-2 border-cyber-pink bg-black p-3 text-center hover:bg-cyber-pink hover:text-black transition-colors font-bold shadow-[0_0_15px_rgba(255,0,127,0.3)]">
              [ YOUTUBE ]
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
