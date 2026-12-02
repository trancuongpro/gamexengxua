import React, { useId } from 'react';
import { TileKind } from '../types/game';

interface FruitArtworkProps {
  kind: TileKind;
  isSmall?: boolean;
  className?: string;
}

const FruitArtworkBase: React.FC<FruitArtworkProps> = ({
  kind,
  isSmall = false,
  className = 'w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const scaleClass = isSmall ? 'scale-[0.86]' : 'scale-100';

  switch (kind) {
    case 'bar': {
      const faceGrad = `barFace-${uid}`;
      const rimGrad = `barRim-${uid}`;
      const glossGrad = `barGloss-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <linearGradient id={rimGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <linearGradient id={faceGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSmall ? '#6EE7B7' : '#FDA4AF'} />
              <stop offset="30%" stopColor={isSmall ? '#10B981' : '#F43F5E'} />
              <stop offset="100%" stopColor={isSmall ? '#065F46' : '#881337'} />
            </linearGradient>
            <linearGradient id={glossGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="66" rx="30" ry="4" fill="#000000" opacity="0.45" />
          <rect x="4" y="20" width="72" height="44" rx="11" fill="#451A03" />
          <rect x="4" y="16" width="72" height="43" rx="11" fill={`url(#${rimGrad})`} />
          <rect x="8" y="20" width="64" height="35" rx="8" fill="#090D16" />
          <rect x="10" y="22" width="60" height="31" rx="6" fill={`url(#${faceGrad})`} />
          <rect x="11" y="22.5" width="58" height="14" rx="5" fill={`url(#${glossGrad})`} />
          <text
            x="40"
            y="46"
            textAnchor="middle"
            fill="#450A0A"
            fontSize="22"
            fontWeight="900"
            fontFamily="Outfit, sans-serif"
            letterSpacing="1.5"
          >
            BAR
          </text>
          <text
            x="40"
            y="44"
            textAnchor="middle"
            fill="#FFFBEB"
            stroke="#78350F"
            strokeWidth="0.9"
            fontSize="22"
            fontWeight="900"
            fontFamily="Outfit, sans-serif"
            letterSpacing="1.5"
          >
            BAR
          </text>
        </svg>
      );
    }

    case 'seven': {
      const mainGrad = `sevMain-${uid}`;
      const sideGrad = `sevSide-${uid}`;
      const goldRim = `sevRim-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <linearGradient id={sideGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9D174D" />
              <stop offset="100%" stopColor="#4C0519" />
            </linearGradient>
            <linearGradient id={mainGrad} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#FBCFE8" />
              <stop offset="28%" stopColor="#EC4899" />
              <stop offset="75%" stopColor="#BE185D" />
              <stop offset="100%" stopColor="#831843" />
            </linearGradient>
            <linearGradient id={goldRim} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="67" rx="28" ry="4" fill="#000000" opacity="0.45" />
          <path d="M12 19 H40 L25 65 H13 L26 29 H12 Z" fill={`url(#${sideGrad})`} />
          <path d="M42 19 H70 L55 65 H43 L56 29 H42 Z" fill={`url(#${sideGrad})`} />
          <path
            d="M9 15 H37 L22 61 H10 L23 25 H9 Z"
            fill={`url(#${mainGrad})`}
            stroke={`url(#${goldRim})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M39 15 H67 L52 61 H40 L53 25 H39 Z"
            fill={`url(#${mainGrad})`}
            stroke={`url(#${goldRim})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M12 18 H33" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <path d="M42 18 H63" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    }

    case 'star': {
      const goldA = `starA-${uid}`;
      const goldB = `starB-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <linearGradient id={goldA} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id={goldB} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="60%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="70" rx="22" ry="4" fill="#000000" opacity="0.45" />
          <polygon
            points="40,10 49.5,29.5 71,32.5 55.5,47.5 59,69 40,59 21,69 24.5,47.5 9,32.5 30.5,29.5"
            fill="#78350F"
          />
          <polygon
            points="40,6 49.5,25.5 71,28.5 55.5,43.5 59,65 40,55 21,65 24.5,43.5 9,28.5 30.5,25.5"
            fill={`url(#${goldA})`}
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon points="40,6 40,38 30.5,25.5" fill="#FFFBEB" opacity="0.55" />
          <polygon points="71,28.5 40,38 49.5,25.5" fill="#FEF08A" opacity="0.35" />
          <polygon points="59,65 40,38 55.5,43.5" fill={`url(#${goldB})`} opacity="0.7" />
          <polygon points="21,65 40,38 40,55" fill="#92400E" opacity="0.45" />
          <polygon points="9,28.5 40,38 24.5,43.5" fill="#D97706" opacity="0.55" />
        </svg>
      );
    }

    case 'watermelon': {
      const rindGrad = `wmRind-${uid}`;
      const fleshGrad = `wmFlesh-${uid}`;
      const glossGrad = `wmGloss-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <linearGradient id={rindGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#052E16" />
            </linearGradient>
            <radialGradient id={fleshGrad} cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="35%" stopColor="#EF4444" />
              <stop offset="85%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </radialGradient>
            <linearGradient id={glossGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="70" rx="22" ry="4" fill="#000000" opacity="0.45" />
          <path
            d="M6 34 C6 58 21 69 40 69 C59 69 74 58 74 34 L69 27 L11 27 Z"
            fill={`url(#${rindGrad})`}
            stroke="#BBF7D0"
            strokeWidth="1.8"
          />
          <path d="M10 31 C10 52 23 62 40 62 C57 62 70 52 70 31 Z" fill="#DCFCE7" />
          <path d="M14 31 C14 49 25 58 40 58 C55 58 66 49 66 31 Z" fill={`url(#${fleshGrad})`} />
          <ellipse cx="40" cy="31" rx="28" ry="8" fill="#F87171" stroke="#FEE2E2" strokeWidth="1" />
          <ellipse cx="40" cy="31" rx="23" ry="5.5" fill={`url(#${glossGrad})`} />
          {[
            [26, 40, -18],
            [34, 46, -6],
            [46, 46, 6],
            [54, 40, 18],
            [40, 51, 0],
          ].map(([cx, cy, rot], i) => (
            <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx="2.1" ry="3.4" fill="#0F172A" />
              <ellipse cx={cx - 0.6} cy={cy - 1} rx="0.6" ry="1.1" fill="#94A3B8" />
            </g>
          ))}
        </svg>
      );
    }

    case 'bell': {
      const bodyGrad = `bellBody-${uid}`;
      const rimGrad = `bellRim-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <linearGradient id={bodyGrad} x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="25%" stopColor="#FDE047" />
              <stop offset="60%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id={rimGrad} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="35%" stopColor="#FEF08A" />
              <stop offset="70%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="70" rx="22" ry="4" fill="#000000" opacity="0.45" />
          <circle cx="40" cy="63" r="7.5" fill="#B45309" stroke="#FDE047" strokeWidth="1.5" />
          <circle cx="38" cy="60.5" r="2.5" fill="#FEF08A" opacity="0.7" />
          <ellipse cx="40" cy="56" rx="26" ry="6.5" fill="#451A03" />
          <circle cx="40" cy="13" r="5.5" fill={`url(#${bodyGrad})`} stroke="#FEF3C7" strokeWidth="1.6" />
          <path
            d="M40 16 C26 16 20 27 19 42 L11 56 C11 59 69 59 69 56 L61 42 C60 27 54 16 40 16 Z"
            fill={`url(#${bodyGrad})`}
            stroke="#FEF9C3"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 54 C24 58 56 58 68 54"
            stroke={`url(#${rimGrad})`}
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M29 24 C26 30 25 38 22 48"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </svg>
      );
    }

    case 'lemon': {
      const bodyGrad = `lemBody-${uid}`;
      const leafGrad = `lemLeaf-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <radialGradient id={bodyGrad} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="30%" stopColor="#BEF264" />
              <stop offset="72%" stopColor="#84CC16" />
              <stop offset="100%" stopColor="#3F6212" />
            </radialGradient>
            <linearGradient id={leafGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="68" rx="22" ry="4" fill="#000000" opacity="0.45" />
          <path
            d="M52 19 C57 9 69 10 68 20 C62 24 55 22 52 19 Z"
            fill={`url(#${leafGrad})`}
            stroke="#DCFCE7"
            strokeWidth="1.5"
          />
          <path
            d="M16 55 C8 47 12 27 25 19 C37 11 54 11 61 19 C69 27 65 47 52 57 C40 66 24 63 16 55 Z"
            fill={`url(#${bodyGrad})`}
            stroke="#ECFCCB"
            strokeWidth="2"
          />
          <path
            d="M27 57 C38 61 50 56 57 46"
            stroke="#D9F99D"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
          <ellipse
            cx="32"
            cy="28"
            rx="10"
            ry="5"
            transform="rotate(-28 32 28)"
            fill="#FFFFFF"
            opacity="0.65"
          />
          <circle cx="46" cy="40" r="1" fill="#4D7C0F" opacity="0.45" />
          <circle cx="51" cy="35" r="1" fill="#4D7C0F" opacity="0.45" />
          <circle cx="42" cy="46" r="1" fill="#4D7C0F" opacity="0.45" />
        </svg>
      );
    }

    case 'orange': {
      const bodyGrad = `orgBody-${uid}`;
      const leafGrad = `orgLeaf-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <radialGradient id={bodyGrad} cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFEDD5" />
              <stop offset="22%" stopColor="#FDBA74" />
              <stop offset="58%" stopColor="#F97316" />
              <stop offset="92%" stopColor="#C2410C" />
              <stop offset="100%" stopColor="#7C2D12" />
            </radialGradient>
            <linearGradient id={leafGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="70" rx="22" ry="4" fill="#000000" opacity="0.45" />
          <circle cx="40" cy="44" r="25" fill={`url(#${bodyGrad})`} stroke="#FED7AA" strokeWidth="1.8" />
          <ellipse cx="40" cy="22" rx="6" ry="2.5" fill="#9A3412" opacity="0.6" />
          <path d="M40 22 L40 12" stroke="#78350F" strokeWidth="3.8" strokeLinecap="round" />
          <path
            d="M40 18 C48 9 61 12 59 21 C51 24 44 22 40 18 Z"
            fill={`url(#${leafGrad})`}
            stroke="#DCFCE7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="30"
            cy="32"
            rx="8.5"
            ry="4.8"
            transform="rotate(-32 30 32)"
            fill="#FFFFFF"
            opacity="0.65"
          />
          <circle cx="50" cy="48" r="1.1" fill="#9A3412" opacity="0.4" />
          <circle cx="45" cy="54" r="1.1" fill="#9A3412" opacity="0.4" />
          <circle cx="54" cy="42" r="1" fill="#9A3412" opacity="0.4" />
        </svg>
      );
    }

    case 'apple': {
      const bodyGrad = `appBody-${uid}`;
      const leafGrad = `appLeaf-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={`${className} ${scaleClass}`} aria-hidden="true">
          <defs>
            <radialGradient id={bodyGrad} cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FEE2E2" />
              <stop offset="22%" stopColor="#F87171" />
              <stop offset="58%" stopColor="#DC2626" />
              <stop offset="92%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#450A0A" />
            </radialGradient>
            <linearGradient id={leafGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="70" rx="22" ry="4" fill="#000000" opacity="0.45" />
          <path
            d="M40 23 C29 16 14 23 14 41 C14 58 26 69 34 69 C37 69 38.5 66.5 40 66.5 C41.5 66.5 43 69 46 69 C54 69 66 58 66 41 C66 23 51 16 40 23 Z"
            fill={`url(#${bodyGrad})`}
            stroke="#FECACA"
            strokeWidth="1.8"
          />
          <path d="M31 23 Q40 29 49 23" stroke="#7F1D1D" strokeWidth="2.5" fill="none" opacity="0.65" />
          <path d="M40 24 C40 16 42 11 46 9" stroke="#78350F" strokeWidth="3.8" strokeLinecap="round" fill="none" />
          <path
            d="M40 19 C32 10 21 13 23 21 C30 23 36 22 40 19 Z"
            fill={`url(#${leafGrad})`}
            stroke="#DCFCE7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="26"
            cy="35"
            rx="4.8"
            ry="9"
            transform="rotate(-18 26 35)"
            fill="#FFFFFF"
            opacity="0.65"
          />
          <circle cx="29" cy="48" r="2.2" fill="#FFFFFF" opacity="0.4" />
        </svg>
      );
    }

    case 'lucky_red':
    case 'lucky_blue': {
      const isRed = kind === 'lucky_red';
      const domeGrad = `lckDome-${uid}`;
      const glossGrad = `lckGloss-${uid}`;
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={domeGrad} cx="38%" cy="30%" r="72%">
              <stop offset="0%" stopColor={isRed ? '#FB7185' : '#60A5FA'} />
              <stop offset="55%" stopColor={isRed ? '#BE123C' : '#1D4ED8'} />
              <stop offset="100%" stopColor={isRed ? '#4C0519' : '#172554'} />
            </radialGradient>
            <linearGradient id={glossGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="68" height="66" rx="15" fill={isRed ? '#4C0519' : '#172554'} />
          <rect
            x="6"
            y="5"
            width="68"
            height="65"
            rx="15"
            fill={`url(#${domeGrad})`}
            stroke={isRed ? '#FDA4AF' : '#93C5FD'}
            strokeWidth="2.6"
          />
          <rect x="9" y="7" width="62" height="28" rx="12" fill={`url(#${glossGrad})`} />
          <text
            x="40"
            y="35"
            textAnchor="middle"
            fill="#FEF08A"
            stroke="#451A03"
            strokeWidth="0.7"
            fontSize="16"
            fontWeight="900"
            fontFamily="Outfit, sans-serif"
          >
            MAY
          </text>
          <text
            x="40"
            y="54"
            textAnchor="middle"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="0.7"
            fontSize="16"
            fontWeight="900"
            fontFamily="Outfit, sans-serif"
          >
            MẮN
          </text>
        </svg>
      );
    }
  }
};

export const FruitArtwork = React.memo(FruitArtworkBase);
