import { useId } from 'react';
import type { Scene } from '../../data/languages/catalog';

interface Palette {
  sky: string;
  horizon: string;
  sun: string;
  far: string;
  mid: string;
  dark: string;
  accent: string;
  water: string;
}

const palettes: Record<Scene, Palette> = {
  europe: { sky: '#8EA4F4', horizon: '#F7C8D8', sun: '#FFE7B6', far: '#8B89CE', mid: '#6D66B5', dark: '#3E3978', accent: '#FFD27D', water: '#C7D3FF' },
  'east-asia': { sky: '#F39AB8', horizon: '#FFD8B0', sun: '#FFF2D2', far: '#E07D9F', mid: '#A85B8C', dark: '#593873', accent: '#FFD273', water: '#FFC9C0' },
  'middle-east': { sky: '#F4B183', horizon: '#FCE2B4', sun: '#FFF4D7', far: '#D59A8B', mid: '#A97786', dark: '#68486C', accent: '#FFDB8B', water: '#F6D4A7' },
  'south-asia': { sky: '#EFA2C8', horizon: '#FFDAA6', sun: '#FFF2CC', far: '#C57DA9', mid: '#956095', dark: '#593C72', accent: '#FFD37F', water: '#FFD1C3' },
  'central-asia': { sky: '#8FBDED', horizon: '#EBD6EA', sun: '#FFF0CE', far: '#8996C7', mid: '#6578B0', dark: '#37477B', accent: '#FFE09C', water: '#C9D9FF' },
  africa: { sky: '#F8AE61', horizon: '#FCE0A5', sun: '#FFF0BA', far: '#D68C60', mid: '#B5685C', dark: '#6C455A', accent: '#FFE28A', water: '#F4C48D' },
};

function EuropeLandmark({ variant, p }: { variant: number; p: Palette }) {
  const mode = variant % 3;
  if (mode === 0) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M143 138 157 86l8-34 6-25 5 25 8 34 14 52h-11l-9-30h-15l-8 30z" />
          <path d="M153 91h29v5h-29zM158 65h19v4h-19zM162 45h11v4h-11z" />
          <path d="M181 138v-22l-6-8 6-8 6 8-6 8v22z" opacity=".85" />
        </g>
        <g fill={p.dark} opacity=".72">
          <path d="M72 138v-24h16v-11l16 11v-20h14v44zM218 138v-34l14-10 14 10v34z" />
        </g>
        <g fill={p.accent} opacity=".9">
          <path d="M80 124h4v5h-4zM96 123h4v5h-4zM108 116h4v5h-4zM226 118h4v5h-4zM240 118h4v5h-4z" />
        </g>
      </g>
    );
  }
  if (mode === 1) {
    return (
      <g fill={p.dark}>
        <path d="M64 138v-25l19-16 20 16v25zm45 0v-31l23-19 24 19v31zm53 0v-21l17-15 18 15v21z" />
        <path d="M117 84V56h8v28zM121 50v8M153 101V70h7v31zM44 138v-18l13-12 12 12v18z" />
        <g fill={p.accent} opacity=".88">
          <path d="M74 124h5v6h-5zM93 124h5v6h-5zM119 120h6v7h-6zM140 120h6v7h-6zM162 121h5v6h-5zM51 128h5v5h-5z" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <g fill={p.dark}>
        <path d="M92 138v-38l26-20 26 20v38h-17v-24h-18v24z" />
        <path d="M116 70V40h14v30zM113 40l10-15 10 15zM121 26V16h3v10z" />
        <path d="M155 138V90h18v48zM158 90l6-14 6 14z" />
        <path d="M179 138v-24l16-13 18 13v24z" />
      </g>
      <circle cx="123" cy="74" r="5" fill={p.accent} />
      <path d="M123 74v4" stroke={p.dark} strokeWidth="1.2" />
      <g fill={p.accent} opacity=".9">
        <path d="M102 128h5v6h-5zM132 128h5v6h-5zM187 128h5v5h-5z" />
      </g>
    </g>
  );
}

function EastAsiaLandmark({ variant, p }: { variant: number; p: Palette }) {
  const mode = variant % 3;
  if (mode === 0) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M116 138V95h58v43zM124 93V74h42v19zM132 72V55h26v17zM139 53V38h12v15z" />
          <path d="M104 97q25-1 41-15 18 14 42 15l-9 5h-66zM115 75q19-2 30-14 14 12 33 14l-8 5h-47zM124 56q14-2 21-14 8 11 22 14l-7 4h-29z" />
          <path d="M144 38 149 23l4 15z" />
        </g>
        <g fill={p.accent} opacity=".9">
          <path d="M128 106h6v8h-6zM142 106h6v8h-6zM156 106h6v8h-6zM136 126h20v12h-20z" />
        </g>
        <g fill="none" stroke={p.dark} strokeWidth="3" opacity=".7">
          <path d="M70 138v-20h28v-14h30M222 138v-26h-22v-16h-24" />
        </g>
      </g>
    );
  }
  if (mode === 1) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M108 138V78h7v60zM180 138V78h7v60zM98 82h99v8H98zM104 68h87v7h-87z" />
          <path d="M91 78q105-18 110 0-8-6-110 0zM122 82V66h6v16zM163 82V66h6v16z" />
          <path d="M84 60q58-12 128 0-64-5-128 0z" opacity=".8" />
        </g>
        <g fill={p.accent} opacity=".9">
          <path d="M117 98h8v10h-8zM160 98h8v10h-8zM138 98h8v10h-8z" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <g fill={p.dark}>
        <path d="M84 138V96l20-14 20 14v42zM118 138V82l26-17 26 17v56zM165 138V100l17-12 18 12v38z" />
        <path d="M110 83 144 64l35 19-6 3h-59zM76 96l28-19 28 19-7 4H84z" />
        <path d="M139 62V36h10v26zM134 37h20v5h-20zM130 31h28v5h-28z" />
      </g>
      <g fill={p.accent} opacity=".9">
        <path d="M92 112h6v8h-6zM112 112h6v8h-6zM130 116h6v9h-6zM148 116h6v9h-6zM166 116h6v8h-6z" />
      </g>
    </g>
  );
}

function MiddleEastLandmark({ variant, p }: { variant: number; p: Palette }) {
  const mode = variant % 3;
  if (mode === 1) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M98 138v-46a13 13 0 0126 0v46zM132 138v-58a15 15 0 0130 0v58zM170 138v-38a11 11 0 0122 0v38z" />
          <path d="M89 138V68h7v70zM80 70l7-14 7 14zM191 138V72h7v66zM184 74l7-14 7 14z" />
          <path d="M60 138v-30h14v30zM64 108l3-9 3 9z" />
        </g>
        <g fill={p.accent} opacity=".92">
          <path d="M109 126v-26a5 5 0 0110 0v26zM138 128v-34a7 7 0 0114 0v34zM177 128v-22a4 4 0 018 0v22z" />
        </g>
        <g fill="none" stroke={p.accent} strokeWidth="1.5" opacity=".7">
          <path d="M66 88v10M86 52v9M211 56v9" />
        </g>
        <g fill={p.accent}>
          <circle cx="66" cy="102" r="3" /><circle cx="86" cy="65" r="3" /><circle cx="211" cy="69" r="3" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <g fill={p.dark}>
        <path d="M92 138V92h72v46zM100 91q0-21 28-36 28 15 28 36zM124 53V39h8v14z" />
        <path d="M82 138V76h7v62zM76 78l6-15 7 15zM167 138V76h7v62zM161 78l6-15 7 15z" />
        <path d="M176 138V98h7v40zM202 138V92h7v46zM197 94l6-14 6 14z" />
      </g>
      <path d="M126 55q2-8 6-11M125 44q5-5 5-11" fill="none" stroke={p.accent} strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <g fill={p.accent} opacity=".92">
        <path d="M108 112v-14a5 5 0 0110 0v14zM128 112v-18a7 7 0 0114 0v18zM152 112v-12a5 5 0 019 0v12z" />
        <path d="M110 128h36v10h-36z" opacity=".75" />
      </g>
    </g>
  );
}

function SouthAsiaLandmark({ variant, p }: { variant: number; p: Palette }) {
  const mode = variant % 3;
  if (mode === 1) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M116 138V96l12-8 12 8v-13l12-8 12 8v13l12-8 12 8v42z" />
          <path d="M108 138V84h8v54zM110 84l2-12 2 12zM190 138V84h8v54zM192 84l2-12 2 12z" />
          <path d="M138 138v-20h16v20z" />
          <path d="M100 138v-28h10v28zM200 138v-28h10v28z" />
        </g>
        <g fill={p.accent} opacity=".9">
          <path d="M121 108h6v8h-6zM139 108h6v8h-6zM159 108h6v8h-6zM123 90h6v7h-6zM157 90h6v7h-6z" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <g fill={p.dark}>
        <path d="M114 138V98h72v40zM126 97V80h48v17z" />
        <path d="M150 80C150 58 132 58 133 42c1-12 12-17 17-27 5 10 17 15 18 27 1 16-18 16-18 38z" />
        <path d="M102 138V76h6v62zM102 76q3-9 3-15 1 9 3 15zM192 138V76h6v62zM192 76q3-9 3-15 1 9 3 15z" />
        <path d="M82 138V92h6v46zM82 92l3-14 3 14zM212 138V92h6v46zM212 92l3-14 3 14z" />
        <path d="M150 43V30h2v13z" />
      </g>
      <g fill={p.accent} opacity=".92">
        <path d="M146 138v-28q0-12 11-12t11 12v28z" />
        <path d="M120 112h7v10h-7zM136 112h7v10h-7zM173 112h7v10h-7z" opacity=".85" />
      </g>
      <g fill={p.accent} opacity=".7">
        <ellipse cx="150" cy="150" rx="48" ry="5" />
      </g>
    </g>
  );
}

function CentralAsiaLandmark({ variant, p }: { variant: number; p: Palette }) {
  const mode = variant % 3;
  if (mode === 1) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M108 138V98h66v40zM120 98V84h42v14z" />
          <path d="M126 84q0-24 15-36 15 12 15 36zM138 48V34h6v14z" />
          <path d="M92 138V78h7v60zM86 80l6-15 7 15zM182 138V78h7v60zM176 80l6-15 7 15z" />
          <path d="M204 138V102h32v36zM210 102l10-15 10 15z" />
        </g>
        <g fill={p.accent} opacity=".9">
          <path d="M138 138V112q0-10 8-10t8 10v26z" />
          <path d="M114 120h6v8h-6zM160 120h6v8h-6z" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <g fill={p.dark}>
        <path d="M104 138V104q0-24 34-32 34 8 34 32v34z" />
        <path d="M124 78q14-12 28 0" fill="none" stroke={p.accent} strokeWidth="3" />
        <path d="M118 104l20-12 20 12M118 118l20-12 20 12" fill="none" stroke={p.accent} strokeWidth="2" opacity=".85" />
        <path d="M138 138v-18h8v18z" />
        <path d="M88 138v-24h16v24zM228 138v-24h16v24zM91 114l5-10 5 10zM231 114l5-10 5 10z" />
        <path d="M132 56l6-10 6 10M128 58h20" fill="none" stroke={p.dark} strokeWidth="3" />
      </g>
      <g fill={p.accent} opacity=".7">
        <circle cx="68" cy="138" r="4" /><circle cx="258" cy="138" r="4" />
      </g>
    </g>
  );
}

function AfricaLandmark({ variant, p }: { variant: number; p: Palette }) {
  const mode = variant % 3;
  if (mode === 1) {
    return (
      <g>
        <g fill={p.dark}>
          <path d="M124 128 156 62l10 5 32 61zM176 138l26-44 8 4 30 40z" />
          <path d="M78 138v-34h30v34zM84 104l9-14 9 14zM58 138v-24h22v24zM62 114l7-11 7 11z" />
          <path d="M224 138c4-24 2-46-10-62 12 4 20 12 24 24 6-10 16-16 28-17-12 6-18 18-20 32v23z" opacity=".9" />
          <path d="M234 78c-4-12-16-16-26-14 12 4 18 10 20 20z" opacity=".9" />
        </g>
        <g fill={p.accent} opacity=".9">
          <path d="M88 116h5v8h-5zM97 116h5v8h-5zM66 124h4v6h-4z" />
        </g>
        <path d="m126 126 30-60 4 2-30 62z" fill={p.accent} opacity=".55" />
      </g>
    );
  }
  return (
    <g>
      <g fill={p.dark}>
        <path d="M126 138 172 58l8 4 46 76zM190 138l28-48 5 3 30 45zM84 138l28-48 5 3 30 45z" />
        <path d="M198 138v-26h26v26zM204 112l7-10 7 10zM234 138v-18h20v18zM238 120l6-9 6 9z" />
      </g>
      <path d="m131 128 36-64M136 128l34-58" stroke={p.accent} strokeWidth="1.5" opacity=".45" />
      <g fill={p.accent} opacity=".8">
        <path d="M206 124h5v7h-5zM240 128h4v5h-4z" />
      </g>
    </g>
  );
}

function Landmark({ scene, variant, palette }: { scene: Scene; variant: number; palette: Palette }) {
  switch (scene) {
    case 'europe':
      return <EuropeLandmark variant={variant} p={palette} />;
    case 'east-asia':
      return <EastAsiaLandmark variant={variant} p={palette} />;
    case 'middle-east':
      return <MiddleEastLandmark variant={variant} p={palette} />;
    case 'south-asia':
      return <SouthAsiaLandmark variant={variant} p={palette} />;
    case 'central-asia':
      return <CentralAsiaLandmark variant={variant} p={palette} />;
    case 'africa':
      return <AfricaLandmark variant={variant} p={palette} />;
  }
}

/**
 * Original vector travel posters rendered locally (no external image requests).
 * Each region has distinct landmarks, palettes and three layout variants, so
 * fifty-plus language cards stay visually rich while remaining tiny and offline.
 */
export function LanguageArtwork({
  scene,
  variant = 0,
  className = '',
}: {
  scene: Scene;
  variant?: number;
  className?: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = palettes[scene];
  const shift = variant % 5;
  const sunX = 236 - shift * 22;
  const sunY = 42 + (variant % 3) * 5;
  const landmarkShift = scene === 'europe' ? 6 - shift * 3 : 8 - shift * 4;

  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${rawId}sky`} x1="0" y1="0" x2="0.7" y2="1">
          <stop stopColor={p.sky} />
          <stop offset="0.58" stopColor={p.horizon} />
          <stop offset="1" stopColor={p.horizon} />
        </linearGradient>
        <radialGradient id={`${rawId}glow`} cx="0.5" cy="0.5" r="0.5">
          <stop stopColor={p.sun} stopOpacity="0.95" />
          <stop offset="0.55" stopColor={p.sun} stopOpacity="0.35" />
          <stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${rawId}water`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={p.water} stopOpacity="0.85" />
          <stop offset="1" stopColor={p.water} stopOpacity="0.2" />
        </linearGradient>
        <pattern id={`${rawId}dots`} width="11" height="11" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.7" fill="#fff" opacity=".28" />
        </pattern>
      </defs>

      <rect width="320" height="180" fill={`url(#${rawId}sky)`} />
      <circle cx={sunX} cy={sunY} r="62" fill={`url(#${rawId}glow)`} />
      <circle cx={sunX} cy={sunY} r="21" fill={p.sun} opacity=".92" />

      <g fill="#fff" opacity=".42">
        <path d={`M18 ${36 + shift * 3}q17-9 37 0 17-7 33 0-18 5-35 1-19 5-35-1z`} />
        <path d={`M${212 - shift * 10} ${24 + (variant % 2) * 8}q12-6 26 0 12-5 23 0-13 4-25 1-13 3-24-1z`} opacity=".75" />
      </g>
      <g stroke={p.dark} strokeWidth="1.6" fill="none" opacity=".45" strokeLinecap="round">
        <path d={`M${58 + shift * 9} ${sunY - 4}q5-5 10 0M${68 + shift * 9} ${sunY - 7}q5-5 10 0`} />
        <path d={`M${152 - shift * 7} ${30 + shift * 2}q4-4 8 0M${160 - shift * 7} ${28 + shift * 2}q4-4 8 0`} />
      </g>

      {/* Distant mountain range and mid-ground dunes/hills */}
      <path d="M0 122 34 92l24 14 30-36 32 32 26-20 34 30 30-18 34 24 30-20 40 24v60H0z" fill={p.far} opacity=".6" />
      <path d="M0 132q44-28 88-12t82-4 82 4 68-10v70H0z" fill={p.mid} />
      <path d="M0 148q54-18 108-4t102 0 110-8v44H0z" fill={p.dark} opacity=".92" />

      <g transform={`translate(${landmarkShift} 5)`}>
        <Landmark scene={scene} variant={variant} palette={p} />
      </g>

      {/* Reflecting river / promenade and foreground curve */}
      <path d="M0 154q60-18 118-2t110 2 92-12v38H0z" fill={`url(#${rawId}water)`} />
      <path d="M0 164q56-12 112 0t112 2 96-8" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".28" />
      <path d="M0 172q64-10 128 0t192-4" fill="none" stroke={p.accent} strokeWidth="2" opacity=".35" />

      {/* Floating sparkles and fireflies */}
      <g fill={p.accent}>
        <circle cx={42 + shift * 7} cy={68 + shift * 2} r="2" opacity=".85" />
        <circle cx={282 - shift * 9} cy={88} r="1.6" opacity=".8" />
        <circle cx={210 + shift * 5} cy={52} r="1.4" opacity=".7" />
        <path d={`M${266 - shift * 11} ${64}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z`} opacity=".8" />
        <path d={`M${72 + shift * 8} ${80 + shift}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z`} opacity=".65" />
      </g>

      <rect width="320" height="180" fill={`url(#${rawId}dots)`} opacity=".7" />
    </svg>
  );
}
