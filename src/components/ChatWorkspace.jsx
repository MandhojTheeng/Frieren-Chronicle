import { useState, useRef, useEffect, useCallback, useLayoutEffect } from 'react';
import MessageItem from './MessageItem';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export default function ChatWorkspace({ onExit }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const scrollRef = useRef(null);
  const textareaRef = useRef(null);
  const containerRef = useRef(null);
  const abortControllerRef = useRef(null);
  
  
  const shouldAutoScroll = useRef(true);

  const scrollToBottom = useCallback((behavior = "auto") => {
    if (scrollRef.current && shouldAutoScroll.current) {
      scrollRef.current.scrollIntoView({ behavior, block: "end" });
    }
  }, []);

  
  useLayoutEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleScroll = useCallback((e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    setIsScrolled(scrollTop > 10);
    
    
    const isAtBottom = scrollHeight - scrollTop <= clientHeight + 50;
    shouldAutoScroll.current = isAtBottom;
  }, []);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const executeChat = async (historyToUse) => {
    setLoading(true);
    setError(null);
    shouldAutoScroll.current = true; 
    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: `Bearer ${GROQ_API_KEY}` 
        },
        signal: abortControllerRef.current.signal,
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: "You are Frieren. Ancient, wise, and calm. Use Markdown." },
            ...historyToUse
          ],
          stream: true,
        }),
      });

      if (!response.ok) throw new Error("Grimoire sync failed.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantReply = "";
      
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");
        
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices[0].delta.content || "";
              assistantReply += content;

              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: "assistant", content: assistantReply };
                return updated;
              });
            } catch (e) {}
          }
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') console.log('Stream stopped');
      else setError(err.message);
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input.trim() };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    executeChat(newHistory);
  };

  const stopGenerating = () => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
  };

  return (
    <div className="relative flex flex-col h-screen w-full bg-[#fcfcfd] text-[#2c2a26] font-serif overflow-hidden">
      
     
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="/1.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]" />
      </div>

      
      <header className={`relative z-50 h-14 transition-all duration-300 flex items-center justify-between px-6 md:px-12 shrink-0 ${
        isScrolled ? 'bg-white/40 backdrop-blur-xl shadow-sm' : 'bg-transparent'
      }`}>
        <div className="flex flex-col">
          <span style={{ color: '#8d7e61' }} className="text-[10px] font-bold tracking-[0.4em] uppercase">Chronicle</span>
          <span style={{ color: '#4c9057' }} className="text-[10px] italic opacity-80">Library of Memories</span>
        </div>
        <button onClick={onExit} className="text-[10px] font-bold uppercase tracking-widest text-[#2c2a26] px-5 py-1.5 rounded-full border border-white/50 bg-white/30 active:scale-95">
          Exit
        </button>
      </header>

      
      <main 
        ref={containerRef} 
        onScroll={handleScroll} 
        style={{ overflowAnchor: 'auto' }} 
        className="relative z-10 flex-1 overflow-y-auto no-scrollbar pt-2 pb-32 md:pb-40 px-4 md:px-0"
      >
        <div className="max-w-2xl w-full mx-auto px-4 md:px-0">
          {messages.length === 0 ? (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
              <h1 className="text-3xl md:text-4xl font-light text-[#2c2a26] leading-tight">
                How shall we spend <br/> 
                <span style={{ color: '#8d7e61' }} className="italic font-serif">this fleeting moment?</span>
              </h1>
            </div>
          ) : (
            <div className="space-y-4 md:space-y-6 py-4">
              {messages.map((msg, i) => (
                <MessageItem 
                  key={i} 
                  msg={msg} 
                  index={i} 
                  isLast={i === messages.length - 1}
                  onRegenerate={() => executeChat(messages)}
                  onEdit={(c) => {
                    const newHistory = [...messages.slice(0, i), { role: 'user', content: c }];
                    setMessages(newHistory);
                    executeChat(newHistory);
                  }}
                />
              ))}
            </div>
          )}
         
          <div ref={scrollRef} className="h-2 w-full" />
        </div>
      </main>

    
      <footer className="absolute bottom-0 left-0 w-full z-50 p-4 md:p-8 pointer-events-none">
        <div className="max-w-2xl mx-auto pointer-events-auto w-full">
          {loading && (
            <div className="flex justify-center mb-3">
              <button 
                onClick={stopGenerating} 
                className="px-3 py-1.5 bg-white/90 backdrop-blur border border-slate-100 rounded-full text-[9px] font-bold uppercase tracking-widest text-[#8d7e61] shadow-xl"
              >
                Stop Transcription
              </button>
            </div>
          )}

          <div className="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-xl rounded-2xl md:rounded-[2rem] p-1.5 md:p-2">
            <form onSubmit={handleSend} className="relative flex items-end">
              <textarea
                ref={textareaRef}
                rows="1"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }}}
                placeholder="Cast your query..."
                className="flex-1 bg-transparent text-sm md:text-lg font-light outline-none text-[#2c2a26] placeholder:text-[#8d7e61]/40 border-none resize-none py-2 px-3 max-h-32"
              />
              <button 
                type="submit" 
                disabled={!input.trim() || loading} 
                style={{ backgroundColor: '#4c9057' }}
                className="shrink-0 w-10 h-10 md:w-13 md:h-13 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-20"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5 12l7-7 7 7"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}