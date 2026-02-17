import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showMainTitle, setShowMainTitle] = useState(false);
  const [showTapPrompt, setShowTapPrompt] = useState(false);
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
    setTimeout(() => setLogoVisible(true), 200);

    const wordInterval = setInterval(() => {
      if (currentWordIndex < industrialWords.length - 1) {
        setCurrentWordIndex(prev => prev + 1);
      } else {
        clearInterval(wordInterval);
        setTimeout(() => {
          setShowMainTitle(true);
          setTimeout(() => {
            setShowTapPrompt(true);
          }, 800);
        }, 600);
      }
    }, 700);

    return () => clearInterval(wordInterval);
  }, [currentWordIndex, industrialWords.length]);

  const handleClick = () => {
    if (showTapPrompt) {
      // Add fade out animation before completing
      const loadingScreen = document.querySelector('.loading-screen');
      if (loadingScreen) {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
          onComplete();
        }, 500);
      } else {
        onComplete();
      }
    }
  };

  return (
    <div 
      className="loading-screen fixed inset-0 z-50 overflow-hidden cursor-pointer transition-all duration-700 ease-in-out font-['Roboto_Condensed',_Oswald,_Montserrat,_Arial,sans-serif]"
      onClick={handleClick}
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
      {/* Subtle animated pattern overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{background: 'repeating-linear-gradient(135deg,rgba(255,255,255,0.02)_0_2px,transparent_2px_20px)',animation:'patternMove 8s linear infinite'}}></div>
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
          {/* Main Company Title: SREE and INFRA side by side, clean color, with subtle glow, and tagline */}
          <div className={`transition-all duration-1000 ease-in-out ${showMainTitle ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'}`}
            style={{filter:'drop-shadow(0 2px 8px #2228)'}}>
            <div className="mb-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-widest uppercase flex flex-row items-center justify-center gap-6">
                <span className={`inline-block text-gray-100 transition-all duration-800 ease-in-out ${showMainTitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{
                    textShadow: '0 0 6px #2228, 0 2px 4px #0006',
                    letterSpacing: '0.18em',
                    fontFamily: "'Roboto Condensed', Oswald, Montserrat, Arial, sans-serif"
                  }}>
                  SREE
                </span>
                <span className={`inline-block text-gray-100 transition-all duration-800 ease-in-out ${showMainTitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{
                    textShadow: '0 0 6px #2228, 0 2px 4px #0006',
                    letterSpacing: '0.18em',
                    fontFamily: "'Roboto Condensed', Oswald, Montserrat, Arial, sans-serif"
                  }}>
                  INFRA
                </span>
              </h1>
              <div className={`transition-all duration-800 ease-in-out delay-600 ${showMainTitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{filter:'drop-shadow(0 2px 4px #2226)'}}>
                <p className="text-lg md:text-xl text-gray-400 font-light tracking-wider mt-2 mb-2 drop-shadow-sm uppercase" style={{letterSpacing:'0.15em', fontFamily: "'Roboto Condensed', Oswald, Montserrat, Arial, sans-serif"}}>
                  Industrial Construction Services
                </p>
                <div className="w-28 h-1 bg-gradient-to-r from-transparent via-slate-400 to-transparent mx-auto rounded-full shadow" style={{opacity:0.5}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Removed Tap to continue and mouse logo, but click-to-continue remains */}
      <style>{`
        @keyframes bgZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        @keyframes patternMove {
          0% { background-position: 0 0; }
          100% { background-position: 100px 100px; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;