export function EtnaLogo() {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Hexagone avec dégradé et lettre E */}
        <div className="relative scale-75 sm:scale-100 origin-left" style={{ transform: 'rotate(-15deg)' }}>
          <svg width="36" height="40" viewBox="0 0 36 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-8 sm:w-9 sm:h-10">
            <defs>
              <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            {/* Hexagone */}
            <path
              d="M18 2L32 11V29L18 38L4 29V11L18 2Z"
              fill="url(#hexGradient)"
              stroke="#60A5FA"
              strokeWidth="0.5"
            />
            {/* Lettre E géométrique style circuit */}
            <g transform="translate(18, 20) rotate(15)" fill="white">
              <rect x="-6" y="-9" width="12" height="2.5" />
              <rect x="-6" y="-9" width="2.5" height="18" />
              <rect x="-6" y="-1.25" width="9" height="2.5" />
              <rect x="-6" y="6.5" width="12" height="2.5" />
            </g>
          </svg>
        </div>

        {/* Texte ETNA */}
        <div className="flex flex-col gap-0.5">
          <div className="text-white font-bold text-base sm:text-xl leading-none tracking-[0.15em]">
            ETNA
          </div>
          <div className="text-[8px] sm:text-[10px] text-white/35 uppercase tracking-[0.3em] leading-none font-medium hidden sm:block">
            ÉCOLE NUMÉRIQUE
          </div>
        </div>
      </div>

      {/* Ligne lumineuse horizontale */}
      <div className="w-[60px] sm:w-[80px] h-[2px] bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent ml-1 hidden sm:block"></div>
    </div>
  );
}
