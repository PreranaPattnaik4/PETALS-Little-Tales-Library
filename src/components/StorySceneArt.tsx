import React from 'react';

/**
 * Bespoke multi-layered pastel watercolor SVG illustration engine.
 * Renders a distinct, character-consistent children's picture-book illustration
 * for every `scene:<storyKey>:<variant>` identifier (including covers for stories
 * 7–10 and unique page-by-page scenes across all 10 stories).
 */

type SceneKey =
  | 'butterfly'
  | 'star'
  | 'oliver'
  | 'mermaid'
  | 'benny'
  | 'cloud'
  | 'elephant'
  | 'library'
  | 'umbrella'
  | 'midnight';

interface ThemePalette {
  skyTop: string;
  skyBottom: string;
  sunOrMoon: string;
  hillBack: string;
  hillFront: string;
  accent: string;
  accentSoft: string;
  ink: string;
}

const PALETTES: Record<SceneKey, ThemePalette[]> = {
  butterfly: [
    { skyTop: '#dceeff', skyBottom: '#fff3d4', sunOrMoon: '#ffd97d', hillBack: '#c8dfba', hillFront: '#9cc48f', accent: '#7ec4ef', accentSoft: '#f6d860', ink: '#3a4236' },
    { skyTop: '#e8e0f7', skyBottom: '#ffe9d6', sunOrMoon: '#ffe49e', hillBack: '#b8d7a9', hillFront: '#88b47b', accent: '#c9a9e8', accentSoft: '#f9d56e', ink: '#383645' },
    { skyTop: '#d4edf9', skyBottom: '#fef6df', sunOrMoon: '#ffd166', hillBack: '#c1ddba', hillFront: '#8fba82', accent: '#f28482', accentSoft: '#f7d154', ink: '#2f3d33' },
    { skyTop: '#f8e6f0', skyBottom: '#fff4d9', sunOrMoon: '#ffe08a', hillBack: '#b5d6ae', hillFront: '#81b07d', accent: '#6fb3e0', accentSoft: '#f5be4f', ink: '#3a323c' },
  ],
  star: [
    { skyTop: '#1b244b', skyBottom: '#4e4884', sunOrMoon: '#ffe08c', hillBack: '#2d3760', hillFront: '#202644', accent: '#ffd977', accentSoft: '#fff2c2', ink: '#e8e2f4' },
    { skyTop: '#242c5c', skyBottom: '#71619c', sunOrMoon: '#ffdf80', hillBack: '#393e6d', hillFront: '#242645', accent: '#ffe699', accentSoft: '#fde9b8', ink: '#f2ecff' },
    { skyTop: '#181e40', skyBottom: '#3e548a', sunOrMoon: '#ffd166', hillBack: '#283359', hillFront: '#1a223b', accent: '#ffc966', accentSoft: '#fff0c9', ink: '#ebf0ff' },
    { skyTop: '#2d2858', skyBottom: '#8d6fa0', sunOrMoon: '#ffe59c', hillBack: '#46396e', hillFront: '#292246', accent: '#ffd97d', accentSoft: '#fff6d6', ink: '#f6effa' },
  ],
  oliver: [
    { skyTop: '#dff0dc', skyBottom: '#fbf1d6', sunOrMoon: '#f9e097', hillBack: '#8cb383', hillFront: '#5a8254', accent: '#d66e3d', accentSoft: '#3d8b8c', ink: '#2f3327' },
    { skyTop: '#e9ebd2', skyBottom: '#f7d8b5', sunOrMoon: '#f7c873', hillBack: '#7ca274', hillFront: '#4f7349', accent: '#cf6435', accentSoft: '#2f7f82', ink: '#2c2922' },
    { skyTop: '#cde5d5', skyBottom: '#eef2d0', sunOrMoon: '#ffe8a8', hillBack: '#70986d', hillFront: '#446845', accent: '#d87644', accentSoft: '#3f9595', ink: '#253129' },
    { skyTop: '#d7e3d4', skyBottom: '#f4e3c5', sunOrMoon: '#ffd480', hillBack: '#819f6a', hillFront: '#546e40', accent: '#c95c2d', accentSoft: '#3a8889', ink: '#332e25' },
  ],
  mermaid: [
    { skyTop: '#a4e3e8', skyBottom: '#4397b0', sunOrMoon: '#f4fbff', hillBack: '#5fa4ba', hillFront: '#e7cfa5', accent: '#4cb5ab', accentSoft: '#f9b8c7', ink: '#1e4252' },
    { skyTop: '#93d4e3', skyBottom: '#2d769b', sunOrMoon: '#e6f7fb', hillBack: '#4287ab', hillFront: '#d9c095', accent: '#41a6a2', accentSoft: '#ffd1dc', ink: '#18374a' },
    { skyTop: '#b7eceb', skyBottom: '#51a4b6', sunOrMoon: '#fff9e6', hillBack: '#65b0bf', hillFront: '#f0dab1', accent: '#4bc0b4', accentSoft: '#f6a8b8', ink: '#1d4554' },
    { skyTop: '#81c5de', skyBottom: '#28648a', sunOrMoon: '#f2faff', hillBack: '#397b9f', hillFront: '#d4ba92', accent: '#3aa09b', accentSoft: '#ffc2d1', ink: '#163242' },
  ],
  benny: [
    { skyTop: '#d5edfa', skyBottom: '#fff7de', sunOrMoon: '#ffdf85', hillBack: '#b9d8a5', hillFront: '#88b371', accent: '#6b95c4', accentSoft: '#e07a5f', ink: '#3b372e' },
    { skyTop: '#e3f2fd', skyBottom: '#fcecc9', sunOrMoon: '#ffd275', hillBack: '#aed19b', hillFront: '#7da565', accent: '#5c85b8', accentSoft: '#d87e65', ink: '#383229' },
    { skyTop: '#d9f0e5', skyBottom: '#fef2d6', sunOrMoon: '#ffe399', hillBack: '#a5ca8f', hillFront: '#72995d', accent: '#7298c2', accentSoft: '#ea8c76', ink: '#2f3529' },
    { skyTop: '#fbe5d8', skyBottom: '#fff3d6', sunOrMoon: '#ffcb74', hillBack: '#b5d09b', hillFront: '#80a668', accent: '#678cb8', accentSoft: '#d9725a', ink: '#3b312a' },
  ],
  cloud: [
    { skyTop: '#c4e4fa', skyBottom: '#ffe6d1', sunOrMoon: '#ffe294', hillBack: '#c0dfb0', hillFront: '#94be82', accent: '#f2a2a8', accentSoft: '#96bde8', ink: '#374454' },
    { skyTop: '#d8e3f9', skyBottom: '#fde8d8', sunOrMoon: '#ffd98e', hillBack: '#b9d8af', hillFront: '#8cb37d', accent: '#a8d5ba', accentSoft: '#c5a6e0', ink: '#363b4e' },
    { skyTop: '#b8dcf7', skyBottom: '#fff1d9', sunOrMoon: '#ffdf7e', hillBack: '#b5d9a8', hillFront: '#86b575', accent: '#f4c97a', accentSoft: '#f2a5b2', ink: '#344150' },
    { skyTop: '#e9daf7', skyBottom: '#ffe6d9', sunOrMoon: '#ffe5a3', hillBack: '#c1d8b2', hillFront: '#90b67f', accent: '#94c2ed', accentSoft: '#f5b0bd', ink: '#3e384e' },
  ],
  elephant: [
    { skyTop: '#fbe7d1', skyBottom: '#f4cfac', sunOrMoon: '#ffe18f', hillBack: '#d2c289', hillFront: '#a6a86a', accent: '#9e97ad', accentSoft: '#d96b6b', ink: '#3a343b' },
    { skyTop: '#dcebf7', skyBottom: '#fdf0d7', sunOrMoon: '#ffd978', hillBack: '#bdd19b', hillFront: '#8faa6a', accent: '#9791a8', accentSoft: '#dc6e6e', ink: '#32353d' },
    { skyTop: '#f5dce3', skyBottom: '#fce9d0', sunOrMoon: '#ffcf70', hillBack: '#c7b88d', hillFront: '#949862', accent: '#a59db5', accentSoft: '#d96b6b', ink: '#383037' },
    { skyTop: '#d3e5ea', skyBottom: '#f6ebd5', sunOrMoon: '#ffe399', hillBack: '#afc392', hillFront: '#7d9960', accent: '#8e88a1', accentSoft: '#cf6161', ink: '#2e3239' },
  ],
  library: [
    { skyTop: '#161b40', skyBottom: '#3c356c', sunOrMoon: '#f7e6ad', hillBack: '#2b2550', hillFront: '#1d193a', accent: '#f2c879', accentSoft: '#9d8cd4', ink: '#f5efe1' },
    { skyTop: '#1e224b', skyBottom: '#51417d', sunOrMoon: '#fff0c2', hillBack: '#342c5c', hillFront: '#201b3d', accent: '#f4c16a', accentSoft: '#c2b0f0', ink: '#faf4e6' },
    { skyTop: '#111635', skyBottom: '#2d3a6b', sunOrMoon: '#f9e3a0', hillBack: '#232852', hillFront: '#161938', accent: '#edc272', accentSoft: '#8e9de0', ink: '#eef0ff' },
    { skyTop: '#241f4a', skyBottom: '#5f467c', sunOrMoon: '#ffe8a8', hillBack: '#3d2f5e', hillFront: '#251c3d', accent: '#f5cc7d', accentSoft: '#d7a8e0', ink: '#f8f0f9' },
  ],
  umbrella: [
    { skyTop: '#b9cad9', skyBottom: '#e5edf2', sunOrMoon: '#f4f7f9', hillBack: '#9fb8a0', hillFront: '#749678', accent: '#d9534f', accentSoft: '#8b684d', ink: '#2d373d' },
    { skyTop: '#c2d3df', skyBottom: '#eef2f5', sunOrMoon: '#fafbfc', hillBack: '#97b49e', hillFront: '#6b8f74', accent: '#d64c4a', accentSoft: '#916c50', ink: '#293438' },
    { skyTop: '#b2c4d6', skyBottom: '#e2eaf2', sunOrMoon: '#eef4fa', hillBack: '#94af98', hillFront: '#688a6d', accent: '#dc5d58', accentSoft: '#8a664a', ink: '#2b333a' },
    { skyTop: '#c7d9e3', skyBottom: '#f7eee2', sunOrMoon: '#ffe3a3', hillBack: '#a5c29e', hillFront: '#7ca376', accent: '#d9534f', accentSoft: '#8e6b4f', ink: '#313734' },
  ],
  midnight: [
    { skyTop: '#15193d', skyBottom: '#393872', sunOrMoon: '#f4ebbf', hillBack: '#272c56', hillFront: '#1b273d', accent: '#c5b8f5', accentSoft: '#fff2be', ink: '#f0ecff' },
    { skyTop: '#1c204a', skyBottom: '#4e417f', sunOrMoon: '#fbf1c7', hillBack: '#312f61', hillFront: '#1d2940', accent: '#d4c8fa', accentSoft: '#ffe9a6', ink: '#f5f1ff' },
    { skyTop: '#101638', skyBottom: '#2d3e6e', sunOrMoon: '#f6ecc0', hillBack: '#203052', hillFront: '#152536', accent: '#b7c8fa', accentSoft: '#fff5c8', ink: '#eef4ff' },
    { skyTop: '#231e4a', skyBottom: '#5a4582', sunOrMoon: '#fff0bd', hillBack: '#372e5c', hillFront: '#1f233b', accent: '#e0c6f5', accentSoft: '#ffe79e', ink: '#faf1ff' },
  ],
};

function parseSceneKey(source: string): { key: SceneKey; pageNum: number; isCover: boolean } {
  const parts = source.split(':');
  const rawKey = (parts[1] || 'butterfly') as SceneKey;
  const key: SceneKey = rawKey in PALETTES ? rawKey : 'butterfly';
  const rawVariant = parts[2] || '1';
  const isCover = rawVariant === 'cover';
  const pageNum = isCover ? 1 : Math.max(1, parseInt(rawVariant, 10) || 1);
  return { key, pageNum, isCover };
}

function hashSeed(n: number, salt: number): number {
  const x = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Draws the consistent character + environmental elements per story */
function renderCharacterLayer(key: SceneKey, p: number, pal: ThemePalette): React.ReactNode {
  const driftX = (hashSeed(p, 1) - 0.5) * 90;
  const driftY = (hashSeed(p, 2) - 0.5) * 45;
  const flip = p % 2 === 0 ? -1 : 1;
  const scaleVar = 0.92 + (p % 3) * 0.08;

  switch (key) {
    case 'butterfly': {
      const bx = 260 + driftX;
      const by = p <= 4 ? 265 : 175 + driftY * 0.7;
      return (
        <g>
          {/* Meadow wildflowers */}
          {[70, 125, 185, 255, 330, 405, 460].map((x, idx) => {
            const h = 45 + (hashSeed(p, idx + 10) * 45);
            const petalColor = idx % 3 === 0 ? '#ffffff' : idx % 3 === 1 ? '#c5a3e0' : '#f7d154';
            return (
              <g key={idx}>
                <path d={`M${x} 380 Q${x + (idx % 2 ? 6 : -6)} ${380 - h / 2} ${x} ${380 - h}`} stroke="#567d52" strokeWidth="3" fill="none" strokeLinecap="round" />
                {[0, 72, 144, 216, 288].map((ang) => (
                  <circle
                    key={ang}
                    cx={x + Math.cos((ang * Math.PI) / 180) * 8}
                    cy={380 - h + Math.sin((ang * Math.PI) / 180) * 8}
                    r="5.5"
                    fill={petalColor}
                    opacity="0.92"
                  />
                ))}
                <circle cx={x} cy={380 - h} r="4" fill="#f0a500" />
              </g>
            );
          })}

          {/* Gentle smiling bumblebee friend */}
          {p >= 3 && (
            <g transform={`translate(${bx + flip * 105}, ${by - 10}) scale(0.85)`}>
              <ellipse cx="-6" cy="-14" rx="9" ry="6" fill="#fff" opacity="0.75" transform="rotate(-20 -6 -14)" />
              <ellipse cx="6" cy="-14" rx="9" ry="6" fill="#fff" opacity="0.75" transform="rotate(20 6 -14)" />
              <ellipse cx="0" cy="0" rx="18" ry="13" fill="#f7c948" stroke="#3a3328" strokeWidth="1.5" />
              <path d="M-7 -12 V12 M3 -13 V13" stroke="#3a3328" strokeWidth="4" />
              <circle cx="11" cy="-2" r="2" fill="#3a3328" />
              <path d="M9 4 Q12 7 15 4" stroke="#3a3328" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </g>
          )}

          {/* Pip the yellow & sky-blue butterfly */}
          <g transform={`translate(${bx}, ${by}) scale(${scaleVar}) rotate(${flip * (p > 5 ? 8 : 3)})`}>
            {/* Shimmer path when flying */}
            {p >= 6 && (
              <path
                d={`M${-flip * 15} 10 Q${-flip * 70} 45 ${-flip * 125} 22`}
                stroke="#fff6c7"
                strokeWidth="2.5"
                strokeDasharray="5 7"
                fill="none"
                opacity="0.8"
              />
            )}
            <ellipse cx="-24" cy="-16" rx="26" ry="18" fill={pal.accent} opacity="0.92" transform="rotate(-26 -24 -16)" />
            <ellipse cx="24" cy="-16" rx="26" ry="18" fill={pal.accent} opacity="0.92" transform="rotate(26 24 -16)" />
            <ellipse cx="-18" cy="12" rx="18" ry="13" fill={pal.accentSoft} opacity="0.95" transform="rotate(18 -18 12)" />
            <ellipse cx="18" cy="12" rx="18" ry="13" fill={pal.accentSoft} opacity="0.95" transform="rotate(-18 18 12)" />
            <circle cx="-27" cy="-18" r="4" fill="#fff8d6" opacity="0.85" />
            <circle cx="27" cy="-18" r="4" fill="#fff8d6" opacity="0.85" />
            <ellipse cx="0" cy="0" rx="5.5" ry="20" fill="#46524e" />
            <circle cx="0" cy="-21" r="6" fill="#46524e" />
            <path d="M-2 -26 Q-10 -38 -15 -36 M2 -26 Q10 -38 15 -36" stroke="#46524e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <circle cx="-2" cy="-22" r="1.1" fill="#fff" />
            <circle cx="2" cy="-22" r="1.1" fill="#fff" />
          </g>

          {/* Dot the tiny ladybug on leaf */}
          <g transform={`translate(${145 + (p % 4) * 58}, 336)`}>
            <ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e05252" />
            <circle cx="9" cy="-1" r="4" fill="#2e2a28" />
            <circle cx="-3" cy="-2" r="1.5" fill="#2e2a28" />
            <circle cx="2" cy="2" r="1.5" fill="#2e2a28" />
          </g>
        </g>
      );
    }

    case 'star': {
      const sx = 250 + driftX;
      const sy = 95 + (p % 5) * 14;
      return (
        <g>
          {/* Soft velvet clouds */}
          <g opacity="0.45" fill="#d8ccf2">
            <ellipse cx={120 + (p * 12) % 80} cy="155" rx="68" ry="22" />
            <ellipse cx={395 - (p * 10) % 70} cy="135" rx="76" ry="24" />
          </g>
          {/* Cozy hilltop cottage with warm window */}
          <g transform="translate(155, 255)">
            <rect x="0" y="25" width="76" height="58" rx="4" fill="#3a3b61" />
            <polygon points="-10,28 38,-6 86,28" fill="#28284a" />
            <rect x="22" y="40" width="32" height="30" rx="3" fill="#ffdf8a" />
            {/* Nora silhouette waving at Stella */}
            <circle cx="38" cy="54" r="6" fill="#5e4033" />
            <path d="M31 70 Q38 60 45 70" fill="#e58c73" />
            <path d="M38 40 V70 M22 55 H54" stroke="#3a3b61" strokeWidth="2.5" />
          </g>
          {/* Golden beam connecting Stella and Nora */}
          <path
            d={`M${sx} ${sy + 20} Q${(sx + 193) / 2 + 25} ${(sy + 295) / 2} 193 295`}
            stroke="#ffe8a6"
            strokeWidth={p >= 8 ? 4 : 2}
            strokeDasharray={p >= 8 ? 'none' : '4 8'}
            fill="none"
            opacity={p >= 8 ? 0.55 : 0.4}
          />
          {/* Background tiny stars */}
          {Array.from({ length: 18 }).map((_, i) => (
            <circle
              key={i}
              cx={30 + hashSeed(p, i + 20) * 460}
              cy={24 + hashSeed(p, i + 40) * 180}
              r={1 + hashSeed(p, i + 60) * 2.2}
              fill="#fff7db"
              opacity={0.4 + hashSeed(p, i + 80) * 0.55}
            />
          ))}
          {/* Stella the tiny golden star */}
          <g transform={`translate(${sx}, ${sy}) scale(${p >= 10 ? 1.28 : 1.0})`}>
            <circle cx="0" cy="0" r="36" fill="#ffe184" opacity="0.22" />
            <circle cx="0" cy="0" r="22" fill="#ffea9f" opacity="0.35" />
            <polygon
              points="0,-24 6,-8 23,-7 10,4 14,21 0,11 -14,21 -10,4 -23,-7 -6,-8"
              fill="#ffd666"
              stroke="#fff4c4"
              strokeWidth="1.5"
            />
            <circle cx="-4" cy="-2" r="1.6" fill="#5c4223" />
            <circle cx="4" cy="-2" r="1.6" fill="#5c4223" />
            <path d="M-3.5 4 Q0 7.5 3.5 4" stroke="#5c4223" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case 'oliver': {
      const fx = 250 + driftX * 0.8;
      return (
        <g>
          {/* Ancient oak trunks framing the whispering forest */}
          {[55, 165, 360, 465].map((x, idx) => (
            <g key={idx}>
              <rect x={x - 16} y="40" width="32" height="310" rx="10" fill={idx % 2 === 0 ? '#5c4b37' : '#6c5a43'} opacity="0.88" />
              <circle cx={x} cy={55 + (idx % 2) * 18} r="72" fill={idx % 2 === 0 ? '#6f9c65' : '#85ad70'} opacity="0.72" />
            </g>
          ))}
          {/* Barnaby the cream owl on branch */}
          <g transform="translate(362, 132)">
            <ellipse cx="0" cy="0" rx="18" ry="24" fill="#f3ebd6" stroke="#6c5a43" strokeWidth="1.5" />
            <ellipse cx="0" cy="-12" rx="13" ry="10" fill="#fffaf0" />
            <circle cx="-5" cy="-12" r="2.2" fill="#3b3024" />
            <circle cx="5" cy="-12" r="2.2" fill="#3b3024" />
            <polygon points="-3,-7 3,-7 0,-2" fill="#d99a4e" />
          </g>
          {/* Floating golden whispering leaves */}
          {Array.from({ length: 9 }).map((_, i) => (
            <ellipse
              key={i}
              cx={90 + hashSeed(p, i + 5) * 340}
              cy={110 + hashSeed(p, i + 17) * 165}
              rx="8"
              ry="4"
              fill={i % 2 === 0 ? '#f6cf6b' : '#b7e3a8'}
              opacity="0.85"
              transform={`rotate(${hashSeed(p, i + 29) * 180} ${90 + hashSeed(p, i + 5) * 340} ${110 + hashSeed(p, i + 17) * 165})`}
            />
          ))}
          {/* Oliver the russet fox in cozy teal scarf */}
          <g transform={`translate(${fx}, 274) scale(${flip}, 1)`}>
            {/* Bushy tail */}
            <path d="M-24 20 Q-66 4 -58 -24 Q-32 -12 -18 14 Z" fill={pal.accent} />
            <path d="M-58 -24 Q-45 -18 -40 -10 Q-52 -4 -58 -24 Z" fill="#fff7e8" />
            {/* Body */}
            <ellipse cx="0" cy="18" rx="30" ry="22" fill={pal.accent} />
            <ellipse cx="10" cy="22" rx="14" ry="14" fill="#fff5e6" />
            {/* Head */}
            <circle cx="16" cy="-12" r="20" fill={pal.accent} />
            <polygon points="4,-24 8,-44 19,-26" fill={pal.accent} />
            <polygon points="18,-26 28,-44 31,-22" fill={pal.accent} />
            <ellipse cx="22" cy="-5" rx="14" ry="9" fill="#fff5e6" />
            <circle cx="34" cy="-7" r="3" fill="#2d2621" />
            <circle cx="20" cy="-14" r="2.2" fill="#2d2621" />
            {/* Teal knit scarf */}
            <rect x="-2" y="2" width="34" height="10" rx="5" fill={pal.accentSoft} />
            <path d="M6 10 L-2 30 L8 31 L14 11 Z" fill={pal.accentSoft} />
          </g>
        </g>
      );
    }

    case 'mermaid': {
      const mx = 235 + driftX * 0.7;
      const my = 185 + driftY * 0.6;
      return (
        <g>
          {/* Sunlight shafts piercing the water */}
          {[90, 210, 340, 440].map((x, idx) => (
            <polygon
              key={idx}
              points={`${x},-10 ${x + 48},-10 ${x - 20},380 ${x - 75},380`}
              fill="#e9fbff"
              opacity={0.14 + (idx % 2) * 0.06}
            />
          ))}
          {/* Coral reef shapes */}
          <g fill="#f29cb0" opacity="0.8">
            <path d="M65 360 Q55 300 85 280 Q95 310 100 360 Z" />
            <path d="M430 360 Q415 295 450 270 Q462 305 468 360 Z" />
          </g>
          <g fill="#84d2c5" opacity="0.75">
            <path d="M110 360 Q120 315 142 300 Q145 330 140 360 Z" />
            <path d="M385 360 Q395 310 418 292 Q420 328 415 360 Z" />
          </g>
          {/* Pastel bubbles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={50 + hashSeed(p, i + 8) * 420}
              cy={35 + hashSeed(p, i + 25) * 280}
              r={4 + hashSeed(p, i + 45) * 9}
              fill="none"
              stroke="#eafcff"
              strokeWidth="1.5"
              opacity="0.65"
            />
          ))}
          {/* Pebbles the sea turtle */}
          <g transform={`translate(${mx + 115}, ${my + 45}) scale(0.9)`}>
            <ellipse cx="0" cy="0" rx="22" ry="14" fill="#639a67" />
            <circle cx="-24" cy="-2" r="9" fill="#89b88b" />
            <circle cx="-27" cy="-4" r="1.6" fill="#233b2e" />
            <ellipse cx="-10" cy="14" rx="8" ry="4" fill="#89b88b" />
            <ellipse cx="10" cy="14" rx="8" ry="4" fill="#89b88b" />
          </g>
          {/* Marina the mermaid */}
          <g transform={`translate(${mx}, ${my})`}>
            {/* Sea-glass teal tail */}
            <path d="M-8 34 Q-32 76 -66 64 Q-78 96 -52 104 Q-16 96 14 42 Z" fill={pal.accent} />
            <path d="M-66 64 L-92 52 L-82 78 L-94 94 L-58 92 Z" fill="#84dad1" />
            {/* Flowing golden curls */}
            <path d="M-18 -26 Q-58 -36 -66 -4 Q-44 10 -24 -4 Z" fill="#e8ba62" />
            <circle cx="0" cy="-16" r="20" fill="#f9d8c2" />
            <path d="M-22 -18 Q-10 -44 16 -32 Q26 -24 22 -10 Q8 -24 -12 -18 Z" fill="#e8ba62" />
            <circle cx="-6" cy="-14" r="2" fill="#3a2f28" />
            <circle cx="6" cy="-14" r="2" fill="#3a2f28" />
            <path d="M-4 -6 Q0 -2 4 -6" stroke="#c77a6e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            {/* Torso */}
            <ellipse cx="0" cy="18" rx="14" ry="20" fill="#f9d8c2" />
            <path d="M-12 8 Q0 18 12 8 L10 20 Q0 24 -10 20 Z" fill="#90d6d4" />
            {/* Glowing rosy pearl */}
            <circle cx="28" cy="12" r="18" fill="#ffe6ee" opacity="0.45" />
            <circle cx="28" cy="12" r="10" fill="#fff0f5" stroke="#f5b6cb" strokeWidth="1.5" />
          </g>
        </g>
      );
    }

    case 'benny': {
      const bx = 240 + driftX * 0.6;
      return (
        <g>
          {/* Wooden garden fence */}
          <rect x="0" y="210" width="520" height="10" fill="#b4926c" opacity="0.7" />
          <rect x="0" y="250" width="520" height="10" fill="#b4926c" opacity="0.7" />
          {[40, 140, 240, 340, 440].map((x) => (
            <rect key={x} x={x} y="190" width="16" height="90" rx="3" fill="#c7a57c" opacity="0.85" />
          ))}
          {/* Robin friend perched on fence */}
          <g transform={`translate(${355 - (p % 3) * 18}, 182)`}>
            <ellipse cx="0" cy="0" rx="14" ry="11" fill="#7d5c45" />
            <ellipse cx="6" cy="2" rx="9" ry="8" fill="#e06f47" />
            <circle cx="11" cy="-6" r="6" fill="#7d5c45" />
            <circle cx="13" cy="-7" r="1.3" fill="#231c16" />
            <polygon points="17,-6 23,-4 17,-2" fill="#d9a14a" />
          </g>
          {/* Growing pastel tulips & sprouts (taller on later pages!) */}
          {[75, 130, 315, 375, 430].map((x, idx) => {
            const growth = Math.min(1, 0.25 + p * 0.07);
            const h = 30 + growth * 58;
            const c = idx % 3 === 0 ? '#f4a2b8' : idx % 3 === 1 ? '#f7d154' : '#c9a6e8';
            return (
              <g key={idx}>
                <line x1={x} y1={350} x2={x} y2={350 - h} stroke="#5d8c4d" strokeWidth="4" strokeLinecap="round" />
                {p >= 4 && (
                  <path
                    d={`M${x - 10} ${350 - h} Q${x} ${334 - h} ${x + 10} ${350 - h} Q${x} ${360 - h} ${x - 10} ${350 - h}`}
                    fill={c}
                  />
                )}
              </g>
            );
          })}
          {/* Benny the cream bunny in blue denim overalls */}
          <g transform={`translate(${bx}, 268)`}>
            {/* Ears */}
            <ellipse cx="-10" cy="-62" rx="8" ry="24" fill="#f3e6d3" transform="rotate(-10 -10 -62)" />
            <ellipse cx="12" cy="-62" rx="8" ry="24" fill="#f3e6d3" transform="rotate(10 12 -62)" />
            <ellipse cx="-10" cy="-62" rx="4" ry="16" fill="#ecc4c4" transform="rotate(-10 -10 -62)" />
            <ellipse cx="12" cy="-62" rx="4" ry="16" fill="#ecc4c4" transform="rotate(10 12 -62)" />
            {/* Head */}
            <circle cx="0" cy="-26" r="26" fill="#f3e6d3" />
            <circle cx="-9" cy="-28" r="2.5" fill="#3a2f26" />
            <circle cx="9" cy="-28" r="2.5" fill="#3a2f26" />
            <ellipse cx="0" cy="-20" rx="4" ry="2.5" fill="#d99a9a" />
            <path d="M-5 -14 Q0 -10 5 -14" stroke="#5b493c" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            {/* Blue overalls */}
            <rect x="-22" y="-2" width="44" height="52" rx="14" fill={pal.accent} />
            <rect x="-18" y="-4" width="8" height="20" rx="3" fill={pal.accent} />
            <rect x="10" y="-4" width="8" height="20" rx="3" fill={pal.accent} />
            <rect x="-6" y="16" width="12" height="10" rx="2" fill="#8bb0d9" />
            {/* Copper watering can */}
            <g transform="translate(36, 12)">
              <rect x="-12" y="0" width="24" height="20" rx="4" fill="#c97d4c" />
              <line x1="12" y1="12" x2="26" y2="2" stroke="#c97d4c" strokeWidth="4" strokeLinecap="round" />
              <path d="M-10 0 Q0 -16 10 0" stroke="#c97d4c" strokeWidth="3" fill="none" />
            </g>
          </g>
        </g>
      );
    }

    case 'cloud': {
      const cx = 250 + driftX * 0.8;
      const cy = 148 + driftY * 0.5;
      return (
        <g>
          {/* Pastel rainbow arches */}
          {['#f2a2a8', '#f9d48b', '#a8d5ba', '#9cc2ea', '#c9a6e0'].map((col, idx) => (
            <path
              key={col}
              d={`M${90 + idx * 11} 340 A${190 - idx * 11} ${190 - idx * 11} 0 0 1 ${470 - idx * 11} 340`}
              fill="none"
              stroke={col}
              strokeWidth="10"
              opacity={p >= 2 ? 0.55 : 0.25}
            />
          ))}
          {/* Gentle raindrops on caring pages */}
          {p >= 7 &&
            p <= 11 &&
            Array.from({ length: 10 }).map((_, i) => (
              <ellipse
                key={i}
                cx={cx - 50 + i * 12}
                cy={cy + 65 + (i % 3) * 26}
                rx="3"
                ry="7"
                fill="#8bc4ed"
                opacity="0.7"
              />
            ))}
          {/* Nimbus the fluffy white cloud */}
          <g transform={`translate(${cx}, ${cy}) scale(${scaleVar})`}>
            <circle cx="-38" cy="8" r="30" fill="#fffefe" />
            <circle cx="0" cy="-12" r="38" fill="#fffefe" />
            <circle cx="40" cy="8" r="30" fill="#fffefe" />
            <rect x="-42" y="8" width="84" height="30" rx="14" fill="#fffefe" />
            <circle cx="-12" cy="4" r="3" fill="#3a4554" />
            <circle cx="12" cy="4" r="3" fill="#3a4554" />
            <ellipse cx="-22" cy="12" rx="7" ry="4" fill="#f7c2c8" opacity="0.75" />
            <ellipse cx="22" cy="12" rx="7" ry="4" fill="#f7c2c8" opacity="0.75" />
            <path d="M-8 14 Q0 22 8 14" stroke="#3a4554" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case 'elephant': {
      const ex = 250 + driftX * 0.5;
      return (
        <g>
          {/* Acacia / savanna soft trees */}
          {[95, 425].map((x, idx) => (
            <g key={idx}>
              <rect x={x - 7} y="160" width="14" height="125" rx="4" fill="#7c634a" />
              <ellipse cx={x} cy="158" rx="68" ry="24" fill="#7b9459" opacity="0.85" />
            </g>
          ))}
          {/* Sound-wave ripples when Peanut speaks bravely */}
          {p >= 8 && (
            <g stroke="#fff5d1" strokeWidth="2.5" fill="none" opacity="0.75">
              <path d={`M${ex + 78} 195 Q${ex + 96} 210 ${ex + 78} 225`} />
              <path d={`M${ex + 92} 182 Q${ex + 118} 210 ${ex + 92} 238`} />
              <path d={`M${ex + 106} 170 Q${ex + 140} 210 ${ex + 106} 250`} />
            </g>
          )}
          {/* Peanut the gentle lavender-grey elephant with berry-red cap */}
          <g transform={`translate(${ex}, 250)`}>
            {/* Body */}
            <ellipse cx="-18" cy="18" rx="54" ry="38" fill={pal.accent} />
            <rect x="-56" y="42" width="18" height="36" rx="7" fill={pal.accent} />
            <rect x="6" y="42" width="18" height="36" rx="7" fill={pal.accent} />
            {/* Big soft ear */}
            <ellipse cx="4" cy="-6" rx="28" ry="32" fill="#857e96" />
            {/* Head */}
            <circle cx="32" cy="-12" r="30" fill={pal.accent} />
            {/* Gentle trunk */}
            <path d="M56 -4 Q84 2 76 34 Q70 46 60 36" stroke={pal.accent} strokeWidth="16" strokeLinecap="round" fill="none" />
            {/* Eye & warm smile */}
            <circle cx="40" cy="-16" r="3" fill="#2b2630" />
            <path d="M46 -4 Q50 0 54 -4" stroke="#3a3340" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            {/* Berry-red cap */}
            <path d="M10 -34 Q32 -56 54 -34 Z" fill={pal.accentSoft} />
            <rect x="34" y="-36" width="28" height="6" rx="3" fill="#c05555" />
          </g>
        </g>
      );
    }

    case 'library': {
      return (
        <g>
          {/* Floating luminous bookshelves */}
          {[70, 415].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, ${145 + (idx === 0 ? p % 3 : -(p % 3)) * 5})`}>
              <rect x="-36" y="0" width="72" height="125" rx="6" fill="#46355c" stroke="#f2c879" strokeWidth="1.5" opacity="0.92" />
              {[18, 52, 86].map((y, rIdx) => (
                <g key={y}>
                  <line x1="-30" y1={y + 22} x2="30" y2={y + 22} stroke="#f2c879" strokeWidth="2" opacity="0.7" />
                  {[-24, -10, 4, 18].map((bx, bIdx) => (
                    <rect
                      key={bx}
                      x={bx}
                      y={y}
                      width="10"
                      height="21"
                      rx="1.5"
                      fill={(rIdx + bIdx) % 3 === 0 ? '#e5b869' : (rIdx + bIdx) % 3 === 1 ? '#8fa7d9' : '#d68ba3'}
                    />
                  ))}
                </g>
              ))}
            </g>
          ))}
          {/* Open glowing golden book in center */}
          <g transform="translate(260, 198)">
            <circle cx="0" cy="0" r="68" fill="#ffe9a6" opacity="0.16" />
            <path d="M0 10 Q-32 -8 -58 2 L-54 34 Q-28 24 0 38 Z" fill="#fff7e2" stroke="#c9a86b" strokeWidth="1.5" />
            <path d="M0 10 Q32 -8 58 2 L54 34 Q28 24 0 38 Z" fill="#fff7e2" stroke="#c9a86b" strokeWidth="1.5" />
            <circle cx="-18" cy="-16" r="3" fill="#ffe184" />
            <circle cx="14" cy="-24" r="4" fill="#ffe184" />
            <circle cx="2" cy="-36" r="2.5" fill="#fff5cc" />
          </g>
          {/* Mina & Theo silhouettes watching in wonder */}
          <g transform="translate(205, 290)">
            <circle cx="0" cy="-24" r="14" fill="#f3cfb6" />
            <path d="M-16 -24 Q0 -44 16 -24 Q14 -12 10 -12 L-10 -12 Z" fill="#4f372d" />
            <path d="M-16 28 Q-12 -10 0 -10 Q12 -10 16 28 Z" fill="#c96b79" />
          </g>
          <g transform="translate(315, 294)">
            <circle cx="0" cy="-24" r="14" fill="#f1c8ad" />
            <path d="M-14 -24 Q0 -42 14 -24 Z" fill="#2d2624" />
            <path d="M-15 26 Q-12 -8 0 -8 Q12 -8 15 26 Z" fill="#5b88a8" />
          </g>
        </g>
      );
    }

    case 'umbrella': {
      return (
        <g>
          {/* Soft angled raindrops */}
          {p < 11 &&
            Array.from({ length: 22 }).map((_, i) => {
              const rx = 20 + hashSeed(p, i + 3) * 480;
              const ry = 20 + hashSeed(p, i + 23) * 260;
              return (
                <line
                  key={i}
                  x1={rx}
                  y1={ry}
                  x2={rx - 6}
                  y2={ry + 18}
                  stroke="#eef5fa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              );
            })}
          {/* Pippin's berry-red umbrella sheltering everyone */}
          <g transform="translate(260, 185)">
            <line x1="0" y1="0" x2="0" y2="128" stroke="#6c4d35" strokeWidth="5" strokeLinecap="round" />
            <path d="M-112 12 Q0 -88 112 12 Q84 2 56 12 Q28 2 0 12 Q-28 2 -56 12 Q-84 2 -112 12 Z" fill={pal.accent} />
            <circle cx="-48" cy="-18" r="7" fill="#fff5f2" opacity="0.85" />
            <circle cx="0" cy="-34" r="7" fill="#fff5f2" opacity="0.85" />
            <circle cx="48" cy="-18" r="7" fill="#fff5f2" opacity="0.85" />
          </g>
          {/* Pippin the hedgehog */}
          <g transform="translate(260, 292)">
            <ellipse cx="0" cy="4" rx="26" ry="20" fill="#7d5a42" />
            <ellipse cx="0" cy="10" rx="18" ry="12" fill="#e6cfbc" />
            <circle cx="-7" cy="4" r="2.2" fill="#2b211a" />
            <circle cx="7" cy="4" r="2.2" fill="#2b211a" />
            <circle cx="0" cy="10" r="3" fill="#2b211a" />
          </g>
          {/* Friends joining under umbrella as story progresses */}
          {p >= 3 && (
            <g transform="translate(200, 296)">
              <circle cx="0" cy="4" r="16" fill="#c7b8a8" />
              <circle cx="-11" cy="-8" r="7" fill="#c7b8a8" />
              <circle cx="11" cy="-8" r="7" fill="#c7b8a8" />
              <circle cx="-4" cy="4" r="1.8" fill="#2b211a" />
              <circle cx="4" cy="4" r="1.8" fill="#2b211a" />
            </g>
          )}
          {p >= 6 && (
            <g transform="translate(320, 298)">
              <ellipse cx="0" cy="4" rx="16" ry="14" fill="#7cb572" />
              <circle cx="-7" cy="-6" r="5" fill="#7cb572" />
              <circle cx="7" cy="-6" r="5" fill="#7cb572" />
              <circle cx="-7" cy="-6" r="2" fill="#2b211a" />
              <circle cx="7" cy="-6" r="2" fill="#2b211a" />
            </g>
          )}
        </g>
      );
    }

    case 'midnight': {
      const bloom = Math.min(1, 0.25 + p * 0.08);
      return (
        <g>
          {/* Soft glowing fireflies */}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={60 + hashSeed(p, i + 11) * 400}
              cy={110 + hashSeed(p, i + 31) * 210}
              r={2.5 + hashSeed(p, i + 51) * 2.5}
              fill="#fff3b8"
              opacity={0.45 + hashSeed(p, i + 71) * 0.5}
            />
          ))}
          {/* Midnight Moonflower glowing brighter as story progresses */}
          <g transform="translate(290, 240)">
            <circle cx="0" cy="-22" r={35 + bloom * 50} fill="#e5d8ff" opacity={0.14 + bloom * 0.14} />
            <path d="M0 100 Q-10 40 0 -18" stroke="#538068" strokeWidth="7" fill="none" strokeLinecap="round" />
            <ellipse cx="-24" cy="46" rx="22" ry="9" fill="#538068" transform="rotate(-24 -24 46)" />
            <ellipse cx="24" cy="36" rx="22" ry="9" fill="#538068" transform="rotate(24 24 36)" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * (16 * bloom)}
                cy={-22 + Math.sin((deg * Math.PI) / 180) * (16 * bloom)}
                rx={12 + bloom * 14}
                ry={20 + bloom * 12}
                fill={deg % 120 === 0 ? '#dcd0ff' : '#f7f3ff'}
                opacity="0.92"
                transform={`rotate(${deg + 90} ${Math.cos((deg * Math.PI) / 180) * (16 * bloom)} ${-22 + Math.sin((deg * Math.PI) / 180) * (16 * bloom)})`}
              />
            ))}
            <circle cx="0" cy="-22" r={10 + bloom * 4} fill="#ffe999" />
          </g>
          {/* Young Maya with small warm lantern */}
          <g transform="translate(178, 272)">
            <circle cx="0" cy="-24" r="16" fill="#f5d2ba" />
            <path d="M-16 -24 Q0 -44 16 -24 Q18 -8 12 -4 L-12 -4 Z" fill="#3a2c29" />
            <path d="M-18 32 Q-12 -10 0 -10 Q12 -10 18 32 Z" fill="#6b5c9e" />
            <rect x="18" y="4" width="14" height="18" rx="3" fill="#ffe085" />
            <circle cx="25" cy="13" r="18" fill="#ffe085" opacity="0.24" />
          </g>
        </g>
      );
    }
  }
}

interface StorySceneArtProps {
  source: string;
  title: string;
  className?: string;
  aspect?: 'cover' | 'page';
}

export const StorySceneArt: React.FC<StorySceneArtProps> = ({
  source,
  title,
  className = '',
  aspect = 'page',
}) => {
  const { key, pageNum, isCover } = parseSceneKey(source);
  const palList = PALETTES[key];
  const pal = palList[(pageNum - 1) % palList.length];
  const isNight = key === 'star' || key === 'library' || key === 'midnight';
  const gradId = `sky-${key}-${pageNum}-${aspect}`;
  const hillBackY = 250 + ((pageNum % 3) * 14);
  const hillFrontY = 300 + ((pageNum % 2) * 12);
  const orbX = isCover ? 390 : 110 + ((pageNum * 73) % 300);
  const orbY = isNight ? 88 : 82 + (pageNum % 3) * 12;

  return (
    <div
      className={`relative overflow-hidden select-none ${
        aspect === 'cover' ? 'aspect-[3/4]' : 'aspect-[4/3]'
      } ${className}`}
      role="img"
      aria-label={`${title} illustration`}
    >
      <svg
        viewBox="0 0 520 380"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pal.skyTop} />
            <stop offset="100%" stopColor={pal.skyBottom} />
          </linearGradient>
        </defs>

        {/* Soft watercolor sky */}
        <rect width="520" height="380" fill={`url(#${gradId})`} />

        {/* Sun or crescent moon */}
        {isNight ? (
          <g transform={`translate(${orbX}, ${orbY})`}>
            <circle cx="0" cy="0" r="34" fill={pal.sunOrMoon} opacity="0.16" />
            <circle cx="0" cy="0" r="22" fill={pal.sunOrMoon} />
            <circle cx="8" cy="-5" r="19" fill={pal.skyTop} />
          </g>
        ) : (
          <g transform={`translate(${orbX}, ${orbY})`}>
            <circle cx="0" cy="0" r="46" fill={pal.sunOrMoon} opacity="0.22" />
            <circle cx="0" cy="0" r="28" fill={pal.sunOrMoon} opacity="0.88" />
          </g>
        )}

        {/* Rolling distant & foreground horizon */}
        <path
          d={`M0 ${hillBackY} Q140 ${hillBackY - 45} 280 ${hillBackY - 12} T520 ${hillBackY - 18} L520 380 L0 380 Z`}
          fill={pal.hillBack}
          opacity="0.92"
        />
        <path
          d={`M0 ${hillFrontY} Q170 ${hillFrontY - 38} 340 ${hillFrontY + 8} T520 ${hillFrontY - 16} L520 380 L0 380 Z`}
          fill={pal.hillFront}
        />

        {/* Character & story-specific scene composition */}
        {renderCharacterLayer(key, pageNum, pal)}

        {/* Subtle warm paper vignette frame */}
        <rect
          x="10"
          y="10"
          width="500"
          height="360"
          rx="10"
          fill="none"
          stroke={isNight ? 'rgba(255,248,220,0.22)' : 'rgba(255,252,244,0.65)'}
          strokeWidth="6"
        />
      </svg>

      {/* Editorial cover title overlay when used for stories 7–10 */}
      {isCover && (
        <div
          className="absolute inset-x-0 bottom-0 p-5 pt-14 pointer-events-none"
          style={{
            background: isNight
              ? 'linear-gradient(to top, rgba(16,14,34,0.78), transparent)'
              : 'linear-gradient(to top, rgba(42,32,22,0.56), transparent)',
          }}
        >
          <p className="font-serif text-lg sm:text-xl font-bold text-white leading-tight drop-shadow-sm text-balance">
            {title}
          </p>
        </div>
      )}
    </div>
  );
};
