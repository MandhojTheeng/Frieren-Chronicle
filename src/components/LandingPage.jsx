import React from 'react';

export default function LandingPage({ onNext }) {
  return (
    <div className="relative min-h-screen w-full bg-[#0a0c10] flex flex-col lg:flex-row overflow-x-hidden font-serif">
      <div className="relative w-full lg:w-1/2 h-[30vh] lg:h-screen shrink-0 overflow-hidden">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-50">
          <source src="/1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-[#0a0c10]" />
      </div>

      <div className="relative w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-8 lg:py-0 bg-[#0a0c10] z-10 flex-grow">
        <div className="max-w-md w-full mx-auto lg:mx-0 animate-reveal-up">
          <header className="mb-4 lg:mb-8">
            <span style={{ color: '#8d7e61' }} className="text-[10px] lg:text-[11px] font-bold tracking-[0.6em] uppercase block mb-2">
              Frieren 
            </span>
            <div className="w-10 h-[2px]" style={{ backgroundColor: '#9fdc7f' }} />
          </header>

          <div className="mb-8 lg:mb-12">
            <h1 className="text-3xl md:text-5xl lg:text-[4.5vw] font-light text-[#fcfcfd] leading-tight mb-4">
              Beyond the <br /> 
              <span style={{ color: '#4c9057' }} className="italic">Endless Path.</span>
            </h1>
            <div style={{ borderColor: '#ccd3f0' }} className="border-l-2 pl-4 lg:pl-6">
              <p className="text-[#ccd3f0]/80 text-sm md:text-lg leading-relaxed italic">
                "It was a mere ten-year journey... but I will spend the next century remembering it."
              </p>
            </div>
          </div>

          <button onClick={onNext} className="group relative flex items-center gap-4 focus:outline-none">
            <div style={{ backgroundColor: '#8ddefc' }} className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300">
               <span className="text-[#0a0c10] text-lg font-bold">→</span>
            </div>
            <span className="text-[10px] lg:text-[11px] font-bold tracking-[0.3em] uppercase text-[#fcfcfd] group-hover:text-[#9fdc7f] transition-colors">
              Begin the Recollection
            </span>
          </button>
        </div>

        <footer className="mt-8 lg:absolute lg:bottom-10 lg:left-20 flex items-center gap-6 opacity-40">
           <div className="flex flex-col">
              <span style={{ color: '#8d7e61' }} className="text-[7px] tracking-widest uppercase">Status</span>
              <span className="text-[9px] text-[#fcfcfd] font-bold tracking-widest uppercase">Ongoing</span>
           </div>
           <div className="w-px h-5 bg-[#ccd3f0]/30" />
           <div className="flex flex-col">
              <span style={{ color: '#8d7e61' }} className="text-[7px] tracking-widest uppercase">Era</span>
              <span className="text-[9px] text-[#fcfcfd] font-bold tracking-widest uppercase">80 Years P.H.</span>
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