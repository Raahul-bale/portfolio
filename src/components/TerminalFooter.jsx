import { CheckCircle2 } from 'lucide-react';

export default function TerminalFooter() {
  return (
    <div className="h-8 bg-[#16161e] border-t border-white/10 flex items-center px-4 text-xs font-mono text-[#7aa2f7] w-full shrink-0">
      <span className="text-[#9ece6a] mr-2 shrink-0">guest@raahul-labs:~$</span>
      <span className="text-[#c0caf5] truncate flex-1">systemctl status portfolio.service --active</span>
      <span className="ml-2 flex items-center text-[#9ece6a] shrink-0">
        (<CheckCircle2 size={12} className="mr-1" /> Running)
      </span>
    </div>
  );
}
