import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showMainTitle, setShowMainTitle] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);

  const industrialWords = [
    "PRECISION",
    "EXCELLENCE", 
    "INNOVATION",
    "SAFETY",
    "QUALITY"
  ];

  useEffect(() => {
    // Logo entrance
    setTimeout(() => setLogoVisible(true), 100);

    const wordInterval = setInterval(() => {
      if (currentWordIndex < industrialWords.length - 1) {
        setCurrentWordIndex(prev => prev + 1);
      } else {
        clearInterval(wordInterval);
        setTimeout(() => {
          setShowMainTitle(true);
        }, 300);
      }
    }, 500);

    return () => clearInterval(wordInterval);
  }, [currentWordIndex, industrialWords.length]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/image.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        animation: 'bgZoom 6s ease-in-out forwards'
      }}
    >
      {/* Animated overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-slate-900/95 to-black/90 animate-gradientMove"></div>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative z-10 text-center px-4 w-full max-w-3xl">
          {/* Logo with enhanced transition and very subtle glow */}
          <div className={`mb-8 transition-all duration-1000 ease-in-out ${logoVisible ? 'opacity-100 scale-110 blur-0' : 'opacity-0 scale-90 blur-sm'}`}
            style={{filter:'drop-shadow(0 2px 8px #2226)'}}>
            <div className="relative flex justify-center">
              <img
                src="/logo.1.jpg.png"
                alt="Logo"
                className="w-24 h-24 md:w-32 md:h-32 object-contain transition-all duration-1000 ease-in-out"
                style={{background: 'none', border: 'none', boxShadow: 'none', filter: 'none'}}
              />
              {/* Subtle neutral glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-300/10 to-blue-400/10 rounded-xl blur-2xl opacity-30"></div>
            </div>
          </div>

          {/* Animated Words with industrial style and metallic effect */}
          <div className="mb-10 h-16 md:h-20 flex items-center justify-center relative">
            {industrialWords.map((word, index) => (
              <span
                key={index}
                className={`absolute text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-widest transition-all duration-700 ease-in-out uppercase ${
                  index === currentWordIndex
                    ? 'opacity-100 scale-100 translate-y-0'
                    : index < currentWordIndex
                    ? 'opacity-0 scale-95 -translate-y-4'
                    : 'opacity-0 scale-105 translate-y-4'
                }`}
                style={{
                  letterSpacing: '0.25em',
                  color: '#fff',
                  textShadow: '0 2px 16px #2563eb88, 0 0 8px #fb923c88',
                  background: 'linear-gradient(90deg, #fff 60%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 2px 8px #2563eb44)'
                }}
              >
                {word}
              </span>
            ))}
          </div>

          {/* Main Company Title: SREE and INFRA with elegant industrial animations */}
          <div className={`transition-all duration-1000 ease-in-out ${showMainTitle ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'}`}
            style={{filter:'drop-shadow(0 2px 8px #2228)'}}>
            <div className="mb-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-widest uppercase flex flex-row items-center justify-center gap-6">
                <span className={`inline-block text-gray-100 transition-all duration-1200 ease-out ${showMainTitle ? 'opacity-100 translate-y-0 animate-titleReveal' : 'opacity-0 translate-y-8'}`}
                  style={{
                    textShadow: '0 0 6px #2228, 0 2px 4px #0006',
                    letterSpacing: '0.18em',
                    fontFamily: "'Roboto Condensed', Oswald, Montserrat, Arial, sans-serif"
                  }}>
                  SREE
                </span>
                <span className={`inline-block text-gray-100 transition-all duration-1200 ease-out delay-300 ${showMainTitle ? 'opacity-100 translate-y-0 animate-titleReveal' : 'opacity-0 translate-y-8'}`}
                  style={{
                    textShadow: '0 0 6px #2228, 0 2px 4px #0006',
                    letterSpacing: '0.18em',
                    fontFamily: "'Roboto Condensed', Oswald, Montserrat, Arial, sans-serif"
                  }}>
                  INFRA
                </span>
              </h1>
              <div className={`transition-all duration-1000 ease-in-out delay-800 ${showMainTitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{filter:'drop-shadow(0 2px 4px #2226)'}}>
                <p className={`text-lg md:text-xl text-gray-400 font-light tracking-wider mt-2 mb-2 drop-shadow-sm uppercase transition-all duration-1000 ease-out delay-1200 ${showMainTitle ? 'animate-taglineFade' : ''}`} 
                   style={{
                     letterSpacing:'0.15em', 
                     fontFamily: "'Roboto Condensed', Oswald, Montserrat, Arial, sans-serif"
                   }}>
                  Industrial Construction Services
                </p>
                <div className={`w-28 h-1 bg-gradient-to-r from-transparent via-slate-400 to-transparent mx-auto rounded-full shadow transition-all duration-1500 ease-out delay-1400 ${showMainTitle ? 'animate-lineExpand' : ''}`} 
                     style={{opacity:0.5}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes bgZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        @keyframes titleReveal {
          0% { 
            opacity: 0; 
            transform: translateY(30px) scale(0.95); 
            filter: blur(2px);
          }
          50% { 
            opacity: 0.8; 
            transform: translateY(5px) scale(0.98); 
            filter: blur(1px);
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
            filter: blur(0px);
          }
        }
        @keyframes taglineFade {
          0% { 
            opacity: 0; 
            transform: translateY(15px); 
            letter-spacing: 0.05em;
          }
          100% { 
            opacity: 1; 
            transform: translateY(0); 
            letter-spacing: 0.12em;
          }
        }
        @keyframes lineExpand {
          0% { 
            width: 0; 
            opacity: 0; 
            transform: scaleX(0);
          }
          50% { 
            width: 3.5rem; 
            opacity: 0.3; 
            transform: scaleX(0.5);
          }
          100% { 
            width: 7rem; 
            opacity: 0.5; 
            transform: scaleX(1);
          }
        }
        .animate-titleReveal {
          animation: titleReveal 1.2s ease-out forwards;
        }
        .animate-taglineFade {
          animation: taglineFade 1s ease-out forwards;
        }
        .animate-lineExpand {
          animation: lineExpand 1.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;