import React from 'react';

export default function StoryPage({ onStartChat }) {
  return (
    <div className="relative min-h-screen w-full bg-[#fcfcfd] flex flex-col lg:flex-row overflow-x-hidden font-serif">
      <div className="relative w-full lg:w-1/2 h-[30vh] lg:h-screen shrink-0 overflow-hidden">
        <img src="/4.jpg" alt="Frieren" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-[#fcfcfd]" />
      </div>

      <div className="relative w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-8 lg:py-0 flex-grow">
        <div className="max-w-md w-full mx-auto lg:mx-0 animate-reveal-up">
          <header className="mb-4 lg:mb-8">
            <span style={{ color: '#8d7e61' }} className="text-[10px] lg:text-[11px] font-bold tracking-[0.6em] uppercase block mb-2">
              Memory Archive
            </span>
            <div className="w-10 h-[2px]" style={{ backgroundColor: '#9fdc7f' }} />
          </header>

          <div className="mb-8 lg:mb-12">
            <h2 className="text-3xl md:text-5xl lg:text-[4vw] font-light text-[#2c2a26] leading-tight mb-4">
              A Story of <br /> 
              <span style={{ color: '#4c9057' }} className="italic">Eternity.</span>
            </h2>
            <div style={{ borderColor: '#ccd3f0' }} className="border-l-2 pl-4 lg:pl-6">
              <p className="text-[#5a564e] text-sm md:text-lg leading-relaxed italic">
                "It is a small, insignificant thing. But the memories remain long after the hero's legend ends."
              </p>
            </div>
          </div>

          <button onClick={onStartChat} className="group relative flex items-center gap-4 focus:outline-none">
            <div style={{ backgroundColor: '#8ddefc' }} className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300">
               {/* Star removed, Arrow added */}
               <span className="text-[#0a0c10] text-lg font-bold">→</span>
            </div>
            <span className="text-[10px] lg:text-[11px] font-bold tracking-[0.3em] uppercase text-[#2c2a26] group-hover:text-[#4c9057] transition-colors">
              Open the Grimoire
            </span>
          </button>
        </div>

        <footer className="mt-8 lg:absolute lg:bottom-10 lg:left-20 flex items-center gap-6 opacity-60">
           <div className="flex flex-col text-[7px] tracking-widest uppercase" style={{ color: '#8d7e61' }}>
              <span>Location</span>
              <span className="text-[9px] text-[#2c2a26] font-bold">The Holy City</span>
           </div>
           <div className="w-px h-5 bg-slate-300" />
           <div className="flex flex-col text-[7px] tracking-widest uppercase" style={{ color: '#8d7e61' }}>
              <span>Chronicle</span>
              <span className="text-[9px] text-[#2c2a26] font-bold">Vol. 080</span>
           </div>
        </footer>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        @keyframes reveal-up { 0% { opacity: 0; transform: translateY(15px); } 100% { opacity: 1; transform: translateY(0); } }
        .animate-reveal-up { animation: reveal-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
}