import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactFormEditor({ template }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, sending, sent

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  // Split template by lines to inject inputs seamlessly
  const lines = template.split('\n');

  return (
    <div className="font-mono text-sm leading-relaxed text-[#c0caf5]">
      {/* Comments */}
      <div className="text-[#565f89] mb-4">
        # Fill out these environment variables to establish a connection.<br/>
        # Click "EXECUTE SEND" below to dispatch the payload.
      </div>

      <div className="flex items-center group mb-2">
        <span className="text-[#bb9af7] mr-2">SENDER_NAME</span>
        <span className="text-[#89ddff] mr-2">=</span>
        <span className="text-[#9ece6a]">"</span>
        <input 
          type="text" 
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Type your name here..."
          className="bg-transparent border-none outline-none text-[#9ece6a] placeholder-[#9ece6a]/40 w-64 border-b border-transparent focus:border-[#9ece6a]/30 transition-colors"
        />
        <span className="text-[#9ece6a]">"</span>
      </div>

      <div className="flex items-center group mb-2">
        <span className="text-[#bb9af7] mr-2">SENDER_EMAIL</span>
        <span className="text-[#89ddff] mr-2">=</span>
        <span className="text-[#9ece6a]">"</span>
        <input 
          type="email" 
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Type your email here..."
          className="bg-transparent border-none outline-none text-[#9ece6a] placeholder-[#9ece6a]/40 w-64 border-b border-transparent focus:border-[#9ece6a]/30 transition-colors"
        />
        <span className="text-[#9ece6a]">"</span>
      </div>

      <div className="flex items-start group mb-6">
        <span className="text-[#bb9af7] mr-2 mt-1">MESSAGE</span>
        <span className="text-[#89ddff] mr-2 mt-1">=</span>
        <span className="text-[#9ece6a] mt-1">"</span>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Type your transmission here..."
          rows={3}
          className="bg-transparent border-none outline-none text-[#9ece6a] placeholder-[#9ece6a]/40 w-full max-w-md border-b border-transparent focus:border-[#9ece6a]/30 transition-colors resize-none mt-1"
        />
        <span className="text-[#9ece6a] self-end mb-1">"</span>
      </div>

      <button 
        onClick={handleSubmit}
        disabled={status !== 'idle'}
        className="flex items-center gap-2 px-4 py-2 bg-[#7aa2f7]/10 text-[#7aa2f7] border border-[#7aa2f7]/30 hover:bg-[#7aa2f7]/20 transition-colors rounded mb-8"
      >
        {status === 'idle' && <><Send size={16} /> [ EXECUTE_SEND ]</>}
        {status === 'sending' && <span className="animate-pulse">TRANSMITTING...</span>}
        {status === 'sent' && <><CheckCircle2 size={16} /> PAYLOAD DELIVERED</>}
      </button>

      {/* Social Links block */}
      <div className="text-[#565f89] mb-2"># --- SOCIAL LINKS ---</div>
      <div className="flex items-center group mb-2">
        <span className="text-[#bb9af7] mr-2">GITHUB_URL</span>
        <span className="text-[#89ddff] mr-2">=</span>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[#9ece6a] hover:underline cursor-pointer">
          "https://github.com/braahul"
        </a>
      </div>
      <div className="flex items-center group mb-2">
        <span className="text-[#bb9af7] mr-2">LINKEDIN_URL</span>
        <span className="text-[#89ddff] mr-2">=</span>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#9ece6a] hover:underline cursor-pointer">
          "https://linkedin.com/in/braahul"
        </a>
      </div>

    </div>
  );
}
