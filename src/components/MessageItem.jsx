import ReactMarkdown from 'react-markdown';
import { useState, memo } from 'react';

const TerminalBlock = memo(({ children }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(String(children));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-6 animate-in fade-in zoom-in-95">
      <div className="absolute -top-3 left-4 px-3 py-1 bg-[#1a1b1e] text-[#9fdc7f] text-[8px] font-black uppercase tracking-[0.3em] rounded-sm z-10 border border-white/10 shadow-xl">
        Archive_Script
      </div>
      <button 
        onClick={handleCopy} 
        className="absolute right-3 top-3 px-2 py-1 text-[9px] font-bold uppercase bg-white/5 hover:bg-[#4c9057]/20 text-neutral-400 hover:text-[#4c9057] rounded transition-all border border-white/10 z-20"
      >
        {copied ? '✓' : 'Copy'}
      </button>
      <div className="w-full overflow-x-auto rounded-xl bg-[#0d0e10]/90 backdrop-blur-md p-5 pt-8 font-mono text-[12px] leading-relaxed text-[#d1d5db] border border-white/5 shadow-2xl">
        <pre><code className="no-scrollbar">{children}</code></pre>
      </div>
    </div>
  );
});

export default function MessageItem({ msg, index, isLast, onRegenerate, onEdit }) {
  const isUser = msg.role === 'user';
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(msg.content);
  const [msgCopied, setMsgCopied] = useState(false);
  
  const imgPath = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.jpg"][index % 4];

  const handleSaveEdit = () => {
    if (editText.trim() !== msg.content) {
      onEdit(editText);
    }
    setIsEditing(false);
  };

  return (
    <div className={`group relative mb-6 last:mb-0 animate-in fade-in slide-in-from-bottom-3 duration-500`}>
      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        
        {/* Profile Section - Now smaller and more compact */}
        <div className="flex md:flex-col items-center md:items-end md:w-20 lg:w-24 shrink-0 gap-2">
          <div className="flex flex-col md:items-end">
            <span style={{ color: isUser ? '#8d7e61' : '#4c9057' }} className="text-[8px] font-black uppercase tracking-[0.2em] leading-none mb-1">
              {isUser ? 'Seeker' : 'Mage'}
            </span>
          </div>
          
          {/* Smaller Image Frame */}
          <div className="relative w-8 h-8 md:w-16 md:h-20 overflow-hidden rounded-lg md:rounded-xl border border-white/40 shadow-sm transition-all duration-700 group-hover:border-[#4c9057]/40">
            <img 
              src={isUser ? "/4.jpg" : imgPath} 
              className={`w-full h-full object-cover transition-all duration-1000 ${isUser ? 'grayscale brightness-110' : 'grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105'}`} 
              alt="Avatar"
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 relative">
          {isEditing ? (
            <div className="bg-white/40 backdrop-blur-md rounded-xl p-4 border border-white/40 shadow-sm">
              <textarea 
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="w-full bg-transparent text-[#2c2a26] text-lg font-light outline-none resize-none"
                rows="3"
              />
              <div className="flex gap-3 mt-3">
                <button 
                  onClick={handleSaveEdit} 
                  style={{ backgroundColor: '#4c9057' }}
                  className="px-3 py-1.5 text-[9px] text-white font-bold uppercase rounded-md shadow-sm hover:brightness-110 transition-all"
                >
                  Confirm Change
                </button>
                <button onClick={() => setIsEditing(false)} className="px-3 py-1.5 text-[9px] font-bold uppercase text-neutral-400">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className={`relative transition-all ${isUser ? 'italic text-neutral-500/80' : 'text-[#2c2a26]'}`}>
              
              {/* Vertical line indicator using the green color */}
              {!isUser && (
                <div className="absolute -left-3 md:-left-4 top-1 bottom-1 w-[1.5px] bg-[#9fdc7f]/30" />
              )}

              <div className="prose prose-neutral max-w-none 
                prose-p:text-[16px] md:prose-p:text-[18px] 
                prose-p:leading-[1.7] 
                prose-p:font-light 
                prose-strong:font-bold prose-strong:text-[#4c9057]
                prose-headings:font-light prose-headings:text-[#2c2a26]">
                <ReactMarkdown components={{ 
                  code({ inline, children, ...props }) { 
                    return !inline ? 
                      <TerminalBlock>{children}</TerminalBlock> : 
                      <code className="text-[#4c9057] bg-[#4c9057]/5 px-1.5 py-0.5 rounded font-medium" {...props}>{children}</code>; 
                  }, 
                  pre({ children }) { return <>{children}</>; } 
                }}>
                  {msg.content}
                </ReactMarkdown>
              </div>

              {/* Green Action Toolbar */}
              <div className="mt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                {isUser ? (
                  <button 
                    onClick={() => setIsEditing(true)} 
                    className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-neutral-400 hover:text-[#4c9057] transition-colors"
                  >
                    Edit
                  </button>
                ) : (
                  <>
                    {isLast && (
                      <button 
                        onClick={onRegenerate} 
                        className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-[#4c9057] hover:brightness-75 transition-colors"
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                        Regenerate
                      </button>
                    )}
                    <button 
                      onClick={() => { navigator.clipboard.writeText(msg.content); setMsgCopied(true); setTimeout(() => setMsgCopied(false), 2000); }}
                      className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-neutral-400 hover:text-[#4c9057] transition-colors"
                    >
                      {msgCopied ? '✓ Copied' : 'Copy'}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Subtle Divider */}
      <div className="mt-6 h-[1px] w-full bg-neutral-200/20" />
    </div>
  );
}