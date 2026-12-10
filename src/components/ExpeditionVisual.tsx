import { useState } from 'react';
import { Compass, Mountain } from 'lucide-react';

interface ExpeditionImageProps {
  src?: string;
  alt: string;
  title: string;
  coordinates?: string;
  className?: string;
}

export function ExpeditionImage({
  src,
  alt,
  title,
  coordinates,
  className = '',
}: ExpeditionImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <TopographicArtwork
        title={title}
        coordinates={coordinates ?? '10°16′S 76°54′W'}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface TopographicArtworkProps {
  title: string;
  coordinates: string;
  className?: string;
}

export function TopographicArtwork({
  title,
  coordinates,
  className = '',
}: TopographicArtworkProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0E1A16] text-[#EEF1EF] flex flex-col justify-between p-6 ${className}`}
      role="img"
      aria-label={`Carta topográfica da rota ${title}`}
    >
      {/* Topographic Contour Lines SVG */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="topoGlow" cx="55%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#C2410C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0E1A16" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="400" fill="url(#topoGlow)" />
        <path
          d="M-40 320 C 80 250, 140 160, 260 190 C 370 218, 450 90, 640 130"
          stroke="#4B665A"
          strokeWidth="1.2"
        />
        <path
          d="M-30 280 C 95 215, 165 125, 275 155 C 380 185, 465 65, 630 100"
          stroke="#4B665A"
          strokeWidth="1.2"
        />
        <path
          d="M-20 240 C 110 175, 190 95, 290 120 C 395 148, 475 40, 620 75"
          stroke="#5C7D6E"
          strokeWidth="1.2"
        />
        <path
          d="M40 380 C 145 310, 200 220, 310 245 C 420 270, 505 160, 640 205"
          stroke="#3C5449"
          strokeWidth="1.2"
        />
        <path
          d="M120 390 C 210 330, 265 260, 360 285 C 455 310, 520 225, 640 260"
          stroke="#3C5449"
          strokeWidth="1"
        />
        <ellipse
          cx="330"
          cy="185"
          rx="125"
          ry="74"
          transform="rotate(-14 330 185)"
          stroke="#D97706"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="335"
          cy="184"
          rx="75"
          ry="42"
          transform="rotate(-14 335 184)"
          stroke="#EA580C"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <circle cx="342" cy="178" r="4" fill="#EA580C" />
        {/* Grid crosshairs */}
        <line x1="150" y1="0" x2="150" y2="400" stroke="#243830" strokeWidth="1" />
        <line x1="300" y1="0" x2="300" y2="400" stroke="#243830" strokeWidth="1" />
        <line x1="450" y1="0" x2="450" y2="400" stroke="#243830" strokeWidth="1" />
        <line x1="0" y1="133" x2="600" y2="133" stroke="#243830" strokeWidth="1" />
        <line x1="0" y1="266" x2="600" y2="266" stroke="#243830" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#B7C4BD]">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-[#FB923C]" aria-hidden="true" />
          <span className="tabular-nums">{coordinates}</span>
        </span>
        <span className="tabular-nums">ESC 1:50.000</span>
      </div>

      <div className="relative z-10 pt-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#FB923C] mb-1">COTA MÁXIMA · 5.020 M</p>
          <p className="font-display text-lg font-semibold text-white leading-snug">{title}</p>
        </div>
        <Mountain className="w-7 h-7 text-[#93A69D] shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}
