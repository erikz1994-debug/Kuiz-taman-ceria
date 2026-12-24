import React from 'react';
import { COLOR_META } from '../data/gameData';
import { ColorId, FruitType, MascotMood, ShapeType, StickerId, VocabKey } from '../types/game';

/**
 * Bobi si Kelinci — animated storybook bunny mascot
 */
export function BobiMascot({
  mood = 'idle',
  className = 'w-32 h-36',
}: {
  mood?: MascotMood;
  className?: string;
}) {
  const isJoy = mood === 'happy' || mood === 'cheer';
  const isEncourage = mood === 'encourage';
  const isThinking = mood === 'thinking';
  const isWave = mood === 'wave' || mood === 'cheer';

  return (
    <svg
      viewBox="0 0 140 160"
      className={`${className} overflow-visible ${isJoy ? 'anim-hop' : isEncourage ? 'anim-shake' : 'anim-float'}`}
      aria-label="Bobi si Kelinci"
      role="img"
    >
      {/* Ground soft shadow */}
      <ellipse cx="70" cy="150" rx="34" ry="7" fill="rgba(43,58,34,0.16)" />

      {/* Left ear */}
      <g className="anim-ear-left">
        <ellipse cx="50" cy="36" rx="12" ry="30" transform="rotate(-12 50 36)" fill="#fff8ea" stroke="#5b4632" strokeWidth="3.5" />
        <ellipse cx="50" cy="37" rx="6" ry="20" transform="rotate(-12 50 37)" fill="#f7b2ad" />
      </g>

      {/* Right ear */}
      <g className="anim-ear-right">
        <ellipse cx="90" cy="36" rx="12" ry="30" transform="rotate(12 90 36)" fill="#fff8ea" stroke="#5b4632" strokeWidth="3.5" />
        <ellipse cx="90" cy="37" rx="6" ry="20" transform="rotate(12 90 37)" fill="#f7b2ad" />
      </g>

      {/* Body */}
      <ellipse cx="70" cy="118" rx="32" ry="28" fill="#fff8ea" stroke="#5b4632" strokeWidth="3.5" />
      {/* Belly patch */}
      <ellipse cx="70" cy="121" rx="20" ry="18" fill="#fffef9" />

      {/* Cute feet */}
      <ellipse cx="54" cy="144" rx="13" ry="7" fill="#fff8ea" stroke="#5b4632" strokeWidth="3" />
      <ellipse cx="86" cy="144" rx="13" ry="7" fill="#fff8ea" stroke="#5b4632" strokeWidth="3" />

      {/* Left arm */}
      <g className={isWave ? 'anim-wave' : ''}>
        <ellipse cx="38" cy="112" rx="10" ry="15" transform="rotate(28 38 112)" fill="#fff8ea" stroke="#5b4632" strokeWidth="3" />
      </g>

      {/* Right arm */}
      <g transform={isThinking ? 'rotate(-35 102 112)' : isCheerArm(mood)}>
        <ellipse cx="102" cy="112" rx="10" ry="15" transform="rotate(-28 102 112)" fill="#fff8ea" stroke="#5b4632" strokeWidth="3" />
      </g>

      {/* Sky-blue bandana scarf */}
      <path d="M44 96 Q70 112 96 96 L92 104 Q70 120 48 104 Z" fill="#3fa2d6" stroke="#2375a8" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M62 106 L70 122 L78 106 Z" fill="#4eb3e6" stroke="#2375a8" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Head */}
      <ellipse cx="70" cy="76" rx="34" ry="29" fill="#fff8ea" stroke="#5b4632" strokeWidth="3.5" />

      {/* Cheeks */}
      <ellipse cx="48" cy="82" rx="7" ry="4.5" fill="#f9a7a1" opacity="0.72" />
      <ellipse cx="92" cy="82" rx="7" ry="4.5" fill="#f9a7a1" opacity="0.72" />

      {/* Eyes */}
      {isJoy ? (
        <g stroke="#3a2c20" strokeWidth="3.6" fill="none" strokeLinecap="round">
          <path d="M51 73 Q56 66 61 73" />
          <path d="M79 73 Q84 66 89 73" />
        </g>
      ) : (
        <g className="anim-blink" style={{ transformOrigin: '70px 72px' }}>
          <ellipse cx="56" cy="72" rx="4.8" ry="5.6" fill="#3a2c20" />
          <ellipse cx="84" cy="72" rx="4.8" ry="5.6" fill="#3a2c20" />
          <circle cx="57.8" cy="70" r="1.9" fill="#ffffff" />
          <circle cx="85.8" cy="70" r="1.9" fill="#ffffff" />
        </g>
      )}

      {/* Nose */}
      <ellipse cx="70" cy="79" rx="4.2" ry="3.2" fill="#ee8188" />

      {/* Mouth */}
      {isJoy ? (
        <path d="M61 85 Q70 96 79 85 Z" fill="#e86f78" stroke="#3a2c20" strokeWidth="2.6" strokeLinejoin="round" />
      ) : isEncourage ? (
        <path d="M63 87 Q70 90 77 86" fill="none" stroke="#3a2c20" strokeWidth="2.8" strokeLinecap="round" />
      ) : isThinking ? (
        <circle cx="71" cy="88" r="3.4" fill="none" stroke="#3a2c20" strokeWidth="2.6" />
      ) : (
        <path d="M62 84 Q66 89 70 84 Q74 89 78 84" fill="none" stroke="#3a2c20" strokeWidth="2.8" strokeLinecap="round" />
      )}

      {/* Little tuft of hair */}
      <path d="M64 49 Q68 41 72 48 Q75 40 78 49" fill="#fff8ea" stroke="#5b4632" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function isCheerArm(mood: MascotMood): string | undefined {
  return mood === 'cheer' ? 'rotate(-24 102 112)' : undefined;
}

/**
 * Koko si Kucing — cute ginger tabby kitten companion
 */
export function KokoMascot({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 130" className={`${className} overflow-visible anim-float`} aria-label="Koko si Kucing" role="img">
      <ellipse cx="65" cy="122" rx="30" ry="6.5" fill="rgba(43,58,34,0.16)" />
      {/* Tail */}
      <path d="M90 100 Q116 92 110 70" fill="none" stroke="#e99142" strokeWidth="10" strokeLinecap="round" className="anim-sway" />
      <path d="M90 100 Q116 92 110 70" fill="none" stroke="#6d4323" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="0" className="anim-sway" opacity="0.25" />

      {/* Ears */}
      <path d="M35 45 L42 18 L60 35 Z" fill="#f3a658" stroke="#6d4323" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M40 40 L44 26 L54 35 Z" fill="#f8b7b0" />
      <path d="M95 45 L88 18 L70 35 Z" fill="#f3a658" stroke="#6d4323" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M90 40 L86 26 L76 35 Z" fill="#f8b7b0" />

      {/* Body */}
      <ellipse cx="65" cy="96" rx="28" ry="23" fill="#f3a658" stroke="#6d4323" strokeWidth="3.2" />
      <ellipse cx="65" cy="100" rx="17" ry="15" fill="#fff4e0" />

      {/* Green bow tie / collar */}
      <rect x="46" y="76" width="38" height="8" rx="4" fill="#4e9a45" stroke="#2d6326" strokeWidth="2.2" />
      <circle cx="65" cy="83" r="5" fill="#f7c531" stroke="#c48a10" strokeWidth="2" />

      {/* Head */}
      <ellipse cx="65" cy="56" rx="31" ry="25" fill="#f3a658" stroke="#6d4323" strokeWidth="3.2" />
      {/* Tabby forehead stripes */}
      <path d="M58 34 L58 43 M65 32 L65 44 M72 34 L72 43" stroke="#c76e24" strokeWidth="3" strokeLinecap="round" />

      {/* Cheeks */}
      <ellipse cx="44" cy="63" rx="6" ry="3.8" fill="#f58b84" opacity="0.68" />
      <ellipse cx="86" cy="63" rx="6" ry="3.8" fill="#f58b84" opacity="0.68" />

      {/* Eyes */}
      <g className="anim-blink" style={{ transformOrigin: '65px 55px' }}>
        <circle cx="53" cy="55" r="4.6" fill="#3a2818" />
        <circle cx="77" cy="55" r="4.6" fill="#3a2818" />
        <circle cx="54.6" cy="53.3" r="1.7" fill="#fff" />
        <circle cx="78.6" cy="53.3" r="1.7" fill="#fff" />
      </g>

      {/* Whiskers */}
      <g stroke="#6d4323" strokeWidth="2" strokeLinecap="round">
        <path d="M36 58 L24 55 M36 63 L24 65" />
        <path d="M94 58 L106 55 M94 63 L106 65" />
      </g>

      {/* Nose & smile */}
      <path d="M62 60 L68 60 L65 64 Z" fill="#e8797e" />
      <path d="M58 66 Q62 71 65 66 Q68 71 72 66" fill="none" stroke="#3a2818" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Cute smiling fruit SVG icons
 */
export function FruitIcon({
  fruit,
  className = 'w-16 h-16',
  showFace = true,
}: {
  fruit: FruitType;
  className?: string;
  showFace?: boolean;
}) {
  const face = showFace ? (
    <g>
      <circle cx="33" cy="40" r="2.6" fill="#3a2518" />
      <circle cx="47" cy="40" r="2.6" fill="#3a2518" />
      <circle cx="34" cy="39" r="0.9" fill="#fff" />
      <circle cx="48" cy="39" r="0.9" fill="#fff" />
      <path d="M36 45 Q40 49 44 45" fill="none" stroke="#3a2518" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="28" cy="44" rx="3.4" ry="2" fill="#ff9e98" opacity="0.7" />
      <ellipse cx="52" cy="44" rx="3.4" ry="2" fill="#ff9e98" opacity="0.7" />
    </g>
  ) : null;

  switch (fruit) {
    case 'apel':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Apel">
          <path d="M40 20 Q42 10 47 9" fill="none" stroke="#7c4d25" strokeWidth="4" strokeLinecap="round" />
          <path d="M43 16 Q56 9 60 20 Q50 25 43 16 Z" fill="#59ad4a" stroke="#347028" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M40 24 C22 14 10 34 16 54 C20 68 32 72 40 67 C48 72 60 68 64 54 C70 34 58 14 40 24 Z" fill="#e84f46" stroke="#a62b24" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="27" cy="32" rx="4.5" ry="7.5" transform="rotate(-24 27 32)" fill="#ff8e86" opacity="0.65" />
          {face}
        </svg>
      );
    case 'jeruk':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Jeruk">
          <path d="M40 16 Q40 9 43 8" fill="none" stroke="#6f4620" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 14 Q55 6 60 17 Q50 22 42 14 Z" fill="#56ad49" stroke="#327027" strokeWidth="2.2" />
          <circle cx="40" cy="43" r="25" fill="#f7962d" stroke="#bd6212" strokeWidth="3" />
          <ellipse cx="29" cy="31" rx="6" ry="4" transform="rotate(-28 29 31)" fill="#ffc57d" opacity="0.7" />
          {face}
        </svg>
      );
    case 'pisang':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Pisang">
          <path d="M22 16 C12 42 26 68 58 64 C63 63 66 56 60 54 C38 55 29 40 31 18 Z" fill="#f9d434" stroke="#bd8f0e" strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 14 L29 12 L31 18 L22 17 Z" fill="#7c5228" />
          <circle cx="60" cy="59" r="3" fill="#7c5228" />
          {showFace && (
            <g transform="translate(-3, 5) rotate(-14 40 40)">
              <circle cx="33" cy="40" r="2.4" fill="#3a2518" />
              <circle cx="45" cy="40" r="2.4" fill="#3a2518" />
              <path d="M36 45 Q39 48 42 45" fill="none" stroke="#3a2518" strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}
        </svg>
      );
    case 'stroberi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Stroberi">
          <path d="M22 25 C16 40 28 67 40 70 C52 67 64 40 58 25 C50 18 30 18 22 25 Z" fill="#ee4e6f" stroke="#a62441" strokeWidth="3" strokeLinejoin="round" />
          <path d="M25 22 L33 14 L40 22 L47 14 L55 22 L46 27 L40 23 L34 27 Z" fill="#52ad47" stroke="#2f6f26" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="29" cy="55" r="1.8" fill="#ffe184" />
          <circle cx="51" cy="55" r="1.8" fill="#ffe184" />
          <circle cx="40" cy="60" r="1.8" fill="#ffe184" />
          {face}
        </svg>
      );
    case 'semangka':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Semangka">
          <path d="M12 36 A29 29 0 0 0 68 36 Z" fill="#46a853" stroke="#266e30" strokeWidth="3" strokeLinejoin="round" />
          <path d="M17 36 A23.5 23.5 0 0 0 63 36 Z" fill="#f7f4dc" />
          <path d="M20 36 A20 20 0 0 0 60 36 Z" fill="#ef5564" />
          <circle cx="30" cy="48" r="1.9" fill="#2b2626" />
          <circle cx="50" cy="48" r="1.9" fill="#2b2626" />
          {showFace && (
            <g transform="translate(0, 2)">
              <circle cx="34" cy="42" r="2.2" fill="#2b2626" />
              <circle cx="46" cy="42" r="2.2" fill="#2b2626" />
              <path d="M36 46 Q40 50 44 46" fill="none" stroke="#2b2626" strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}
        </svg>
      );
  }
}

/**
 * Expressive animated shape toys with blinking eyes
 */
export function ShapeToy({
  shape,
  color,
  className = 'w-20 h-20',
  withFace = true,
}: {
  shape: ShapeType;
  color: ColorId;
  className?: string;
  withFace?: boolean;
}) {
  const meta = COLOR_META[color];
  const face = withFace ? (
    <g>
      <circle cx="41" cy="52" r="3.4" fill="#2f2218" />
      <circle cx="59" cy="52" r="3.4" fill="#2f2218" />
      <circle cx="42.2" cy="50.6" r="1.2" fill="#fff" />
      <circle cx="60.2" cy="50.6" r="1.2" fill="#fff" />
      <path d="M45 59 Q50 64 55 59" fill="none" stroke="#2f2218" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ) : null;

  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={`${shape} ${color}`}>
      {shape === 'lingkaran' && (
        <>
          <circle cx="50" cy="50" r="38" fill={meta.fill} stroke={meta.stroke} strokeWidth="4.5" />
          <ellipse cx="36" cy="30" rx="9" ry="5" transform="rotate(-28 36 30)" fill={meta.shade} opacity="0.7" />
        </>
      )}
      {shape === 'kotak' && (
        <>
          <rect x="16" y="16" width="68" height="68" rx="14" fill={meta.fill} stroke={meta.stroke} strokeWidth="4.5" />
          <rect x="26" y="24" width="22" height="7" rx="3.5" fill={meta.shade} opacity="0.65" />
        </>
      )}
      {shape === 'segitiga' && (
        <>
          <path d="M50 13 L89 82 Q91 86 86 86 L14 86 Q9 86 11 82 Z" fill={meta.fill} stroke={meta.stroke} strokeWidth="4.5" strokeLinejoin="round" />
          <g transform="translate(0, 8)">{face}</g>
        </>
      )}
      {shape === 'bintang' && (
        <>
          <path
            d="M50 10 L61 35 L89 37 L67 55 L74 83 L50 68 L26 83 L33 55 L11 37 L39 35 Z"
            fill={meta.fill}
            stroke={meta.stroke}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <g transform="translate(0, -1)">{face}</g>
        </>
      )}
      {shape === 'hati' && (
        <>
          <path
            d="M50 84 C20 64 11 46 11 31 C11 17 22 10 34 10 C42 10 47 15 50 22 C53 15 58 10 66 10 C78 10 89 17 89 31 C89 46 80 64 50 84 Z"
            fill={meta.fill}
            stroke={meta.stroke}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <g transform="translate(0, -6)">{face}</g>
        </>
      )}
      {shape === 'wajik' && (
        <>
          <path d="M50 10 L86 50 L50 90 L14 50 Z" fill={meta.fill} stroke={meta.stroke} strokeWidth="4.5" strokeLinejoin="round" />
          <g transform="translate(0, -2)">{face}</g>
        </>
      )}
      {(shape === 'lingkaran' || shape === 'kotak') && face}
    </svg>
  );
}

/**
 * Custom cute storybook SVG illustrations for Tebak Huruf vocabulary
 */
export function VocabIcon({ vocabKey, className = 'w-28 h-28' }: { vocabKey: VocabKey; className?: string }) {
  switch (vocabKey) {
    case 'apel':
      return <FruitIcon fruit="apel" className={className} />;
    case 'jeruk':
      return <FruitIcon fruit="jeruk" className={className} />;
    case 'kucing':
      return <KokoMascot className={className} />;
    case 'bebek':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Bebek">
          <ellipse cx="50" cy="64" rx="28" ry="20" fill="#fbd144" stroke="#bd8f10" strokeWidth="3.5" />
          <circle cx="38" cy="38" r="18" fill="#fbd144" stroke="#bd8f10" strokeWidth="3.5" />
          <path d="M22 40 L9 44 L22 48 Z" fill="#f38228" stroke="#b3540d" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="33" cy="35" r="3" fill="#2d2015" />
          <circle cx="34" cy="34" r="1" fill="#fff" />
          <path d="M48 62 Q64 56 68 70 Q54 74 48 62 Z" fill="#f5bc23" stroke="#bd8f10" strokeWidth="2.5" />
          <path d="M76 58 Q86 48 80 68 Z" fill="#fbd144" stroke="#bd8f10" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'bunga':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Bunga">
          <path d="M50 54 L50 92" stroke="#4d9d45" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="38" cy="76" rx="11" ry="6" transform="rotate(-24 38 76)" fill="#62b959" stroke="#36752f" strokeWidth="2.2" />
          <ellipse cx="62" cy="72" rx="11" ry="6" transform="rotate(24 62 72)" fill="#62b959" stroke="#36752f" strokeWidth="2.2" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse key={deg} cx="50" cy="24" rx="11" ry="14" transform={`rotate(${deg} 50 42)`} fill="#f48096" stroke="#b8425a" strokeWidth="2.5" />
          ))}
          <circle cx="50" cy="42" r="13" fill="#f8c83c" stroke="#c78d10" strokeWidth="2.8" />
          <circle cx="46" cy="40" r="2" fill="#3a2818" />
          <circle cx="54" cy="40" r="2" fill="#3a2818" />
          <path d="M46 46 Q50 50 54 46" fill="none" stroke="#3a2818" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'daun':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Daun">
          <path d="M22 80 C16 40 44 16 82 18 C82 58 58 84 22 80 Z" fill="#59b555" stroke="#2f752b" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M20 82 Q48 54 74 26" fill="none" stroke="#2f752b" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M40 60 L40 42 M54 47 L68 48" fill="none" stroke="#2f752b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'gajah':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gajah">
          <ellipse cx="26" cy="48" rx="16" ry="22" fill="#8ca6be" stroke="#4d657c" strokeWidth="3" />
          <ellipse cx="74" cy="48" rx="16" ry="22" fill="#8ca6be" stroke="#4d657c" strokeWidth="3" />
          <ellipse cx="26" cy="48" rx="9" ry="14" fill="#d9a7b2" />
          <ellipse cx="74" cy="48" rx="9" ry="14" fill="#d9a7b2" />
          <circle cx="50" cy="48" r="24" fill="#9fb6cb" stroke="#4d657c" strokeWidth="3.2" />
          <path d="M46 56 Q44 82 56 84 Q62 84 58 76 Q53 74 54 56" fill="#9fb6cb" stroke="#4d657c" strokeWidth="3" strokeLinecap="round" />
          <circle cx="42" cy="43" r="3.2" fill="#2c333a" />
          <circle cx="58" cy="43" r="3.2" fill="#2c333a" />
        </svg>
      );
    case 'ikan':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Ikan">
          <path d="M68 50 L90 32 L90 68 Z" fill="#3fa2d6" stroke="#216a94" strokeWidth="3.2" strokeLinejoin="round" />
          <ellipse cx="44" cy="50" rx="30" ry="20" fill="#58b9ec" stroke="#216a94" strokeWidth="3.2" />
          <path d="M36 31 Q46 18 55 32" fill="#3fa2d6" stroke="#216a94" strokeWidth="2.8" />
          <circle cx="29" cy="46" r="4.2" fill="#fff" />
          <circle cx="28" cy="46" r="2.2" fill="#20303d" />
          <path d="M22 55 Q27 59 31 55" fill="none" stroke="#20303d" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="14" cy="30" r="4" fill="#bfe8fc" stroke="#3fa2d6" strokeWidth="1.8" />
        </svg>
      );
    case 'matahari':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Matahari">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1="50" y1="10" x2="50" y2="20" transform={`rotate(${deg} 50 50)`} stroke="#f5a623" strokeWidth="6" strokeLinecap="round" />
          ))}
          <circle cx="50" cy="50" r="24" fill="#ffd23f" stroke="#d48c0f" strokeWidth="3.5" />
          <circle cx="42" cy="47" r="3" fill="#4f3512" />
          <circle cx="58" cy="47" r="3" fill="#4f3512" />
          <path d="M43 56 Q50 63 57 56" fill="none" stroke="#4f3512" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="35" cy="54" rx="4" ry="2.5" fill="#f78c6b" opacity="0.65" />
          <ellipse cx="65" cy="54" rx="4" ry="2.5" fill="#f78c6b" opacity="0.65" />
        </svg>
      );
    case 'mobil':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Mobil">
          <path d="M22 54 L30 34 Q34 28 42 28 L60 28 Q68 28 72 34 L80 54 Z" fill="#e85d56" stroke="#a62d27" strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="12" y="50" width="76" height="22" rx="9" fill="#e85d56" stroke="#a62d27" strokeWidth="3.2" />
          <path d="M32 36 L47 36 L47 48 L26 48 Z" fill="#b7e7fc" stroke="#2f7ca6" strokeWidth="2" />
          <path d="M53 36 L67 36 L73 48 L53 48 Z" fill="#b7e7fc" stroke="#2f7ca6" strokeWidth="2" />
          <circle cx="30" cy="72" r="10" fill="#4a5568" stroke="#2d3748" strokeWidth="3" />
          <circle cx="30" cy="72" r="4" fill="#edf2f7" />
          <circle cx="70" cy="72" r="10" fill="#4a5568" stroke="#2d3748" strokeWidth="3" />
          <circle cx="70" cy="72" r="4" fill="#edf2f7" />
        </svg>
      );
    case 'payung':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Payung">
          <path d="M50 48 L50 78 Q50 88 40 88 Q34 88 34 82" fill="none" stroke="#8b5a2b" strokeWidth="5" strokeLinecap="round" />
          <path d="M12 52 A38 34 0 0 1 88 52 Q78 44 68 52 Q59 44 50 52 Q41 44 32 52 Q22 44 12 52 Z" fill="#3fa2d6" stroke="#2375a8" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M50 18 Q40 34 32 52 M50 18 Q60 34 68 52" fill="none" stroke="#9be0ff" strokeWidth="2.5" />
        </svg>
      );
    case 'rumah':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Rumah">
          <rect x="22" y="48" width="56" height="38" rx="4" fill="#fff2d6" stroke="#8b5a2b" strokeWidth="3.2" />
          <path d="M12 52 L50 16 L88 52 Z" fill="#e85d56" stroke="#a62d27" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="42" y="60" width="16" height="26" rx="4" fill="#9d6b3d" stroke="#5b3a1c" strokeWidth="2.6" />
          <rect x="28" y="58" width="10" height="10" rx="2" fill="#99dcf7" stroke="#2f7ca6" strokeWidth="2" />
          <rect x="62" y="58" width="10" height="10" rx="2" fill="#99dcf7" stroke="#2f7ca6" strokeWidth="2" />
        </svg>
      );
    case 'topi':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Topi">
          <path d="M24 58 C24 30 76 30 76 58 Z" fill="#3fa2d6" stroke="#2375a8" strokeWidth="3.2" />
          <path d="M24 54 L76 54 L76 62 L24 62 Z" fill="#f5a623" stroke="#b8760d" strokeWidth="2" />
          <ellipse cx="50" cy="64" rx="40" ry="11" fill="#3fa2d6" stroke="#2375a8" strokeWidth="3.2" />
          <circle cx="50" cy="30" r="6" fill="#f5a623" stroke="#b8760d" strokeWidth="2.2" />
        </svg>
      );
    case 'awan':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Awan">
          <path
            d="M25 68 L74 68 A16 16 0 0 0 74 36 A20 20 0 0 0 38 30 A15 15 0 0 0 25 68 Z"
            fill="#ffffff"
            stroke="#7eb9d9"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="51" r="2.6" fill="#3a4c59" />
          <circle cx="58" cy="51" r="2.6" fill="#3a4c59" />
          <path d="M46 57 Q50 61 54 57" fill="none" stroke="#3a4c59" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'jam':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Jam">
          <circle cx="28" cy="24" r="10" fill="#f5a623" stroke="#b8760d" strokeWidth="3" />
          <circle cx="72" cy="24" r="10" fill="#f5a623" stroke="#b8760d" strokeWidth="3" />
          <circle cx="50" cy="54" r="30" fill="#e85d56" stroke="#a62d27" strokeWidth="3.5" />
          <circle cx="50" cy="54" r="23" fill="#fffdf5" />
          <line x1="50" y1="54" x2="50" y2="39" stroke="#2b3a22" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="54" x2="62" y2="59" stroke="#2b3a22" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="50" cy="54" r="3.5" fill="#e85d56" />
        </svg>
      );
    case 'bulan':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Bulan">
          <path
            d="M62 18 A32 32 0 1 0 82 68 A25 25 0 1 1 62 18 Z"
            fill="#ffd65a"
            stroke="#c79210"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="48" r="2.6" fill="#4f3710" />
          <path d="M40 56 Q44 60 49 56" fill="none" stroke="#4f3710" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Cute teal wooden toy train engine for Kereta Pola
 */
export function ToyTrainEngine({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 96" className={`${className} overflow-visible`} aria-label="Lokomotif Kereta">
      {/* Steam puffs */}
      <circle cx="88" cy="18" r="8" fill="#ffffff" opacity="0.9" className="anim-smoke-1" />
      <circle cx="88" cy="18" r="6" fill="#ffffff" opacity="0.85" className="anim-smoke-2" />
      <circle cx="88" cy="18" r="7" fill="#ffffff" opacity="0.8" className="anim-smoke-3" />

      {/* Cabin */}
      <rect x="14" y="20" width="38" height="48" rx="6" fill="#2f9b93" stroke="#1b635e" strokeWidth="3.2" />
      <rect x="10" y="14" width="46" height="9" rx="4.5" fill="#d9944a" stroke="#8b5a2b" strokeWidth="2.8" />
      <rect x="22" y="29" width="22" height="18" rx="4" fill="#d7f3fc" stroke="#1b635e" strokeWidth="2.6" />

      {/* Boiler */}
      <rect x="48" y="34" width="54" height="34" rx="10" fill="#44b5ac" stroke="#1b635e" strokeWidth="3.2" />
      {/* Chimney */}
      <path d="M82 34 L79 18 L97 18 L94 34 Z" fill="#f7c531" stroke="#b87e0e" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Cowcatcher */}
      <path d="M100 54 L114 68 L100 68 Z" fill="#8b5a2b" stroke="#5b3a1c" strokeWidth="2.6" strokeLinejoin="round" />

      {/* Friendly face on front */}
      <circle cx="90" cy="49" r="2.6" fill="#183633" />
      <path d="M87 56 Q92 60 96 56" fill="none" stroke="#183633" strokeWidth="2.4" strokeLinecap="round" />

      {/* Base chassis */}
      <rect x="12" y="64" width="94" height="8" rx="4" fill="#e85d56" stroke="#a62d27" strokeWidth="2.6" />

      {/* Spinning wheels */}
      <g className="anim-wheel">
        <circle cx="32" cy="76" r="14" fill="#e85d56" stroke="#7c231f" strokeWidth="3" />
        <circle cx="32" cy="76" r="5" fill="#fff4d6" />
        <line x1="32" y1="62" x2="32" y2="90" stroke="#7c231f" strokeWidth="2" />
      </g>
      <g className="anim-wheel">
        <circle cx="68" cy="78" r="12" fill="#e85d56" stroke="#7c231f" strokeWidth="3" />
        <circle cx="68" cy="78" r="4.5" fill="#fff4d6" />
        <line x1="68" y1="66" x2="68" y2="90" stroke="#7c231f" strokeWidth="2" />
      </g>
      <g className="anim-wheel">
        <circle cx="94" cy="78" r="12" fill="#e85d56" stroke="#7c231f" strokeWidth="3" />
        <circle cx="94" cy="78" r="4.5" fill="#fff4d6" />
        <line x1="94" y1="66" x2="94" y2="90" stroke="#7c231f" strokeWidth="2" />
      </g>
    </svg>
  );
}

/**
 * Collectible cute sticker artwork (12 stickers)
 */
export function StickerArt({ id, className = 'w-16 h-16' }: { id: StickerId; className?: string }) {
  switch (id) {
    case 'bobi_halo':
      return <BobiMascot mood="wave" className={className} />;
    case 'koko_senyum':
      return <KokoMascot className={className} />;
    case 'apel_manis':
      return <FruitIcon fruit="apel" className={className} />;
    case 'bebek_kuning':
      return <VocabIcon vocabKey="bebek" className={className} />;
    case 'ikan_biru':
      return <VocabIcon vocabKey="ikan" className={className} />;
    case 'bintang_emas':
      return <ShapeToy shape="bintang" color="kuning" className={className} />;
    case 'kereta_lucu':
      return <ToyTrainEngine className={className} />;
    case 'matahari_pagi':
      return <VocabIcon vocabKey="matahari" className={className} />;
    case 'pelangi_ceria':
      return (
        <svg viewBox="0 0 100 80" className={className} aria-label="Pelangi Ceria">
          <path d="M12 66 A38 38 0 0 1 88 66" fill="none" stroke="#ea5a52" strokeWidth="8" strokeLinecap="round" />
          <path d="M20 66 A30 30 0 0 1 80 66" fill="none" stroke="#f7c531" strokeWidth="8" strokeLinecap="round" />
          <path d="M28 66 A22 22 0 0 1 72 66" fill="none" stroke="#54b05c" strokeWidth="8" strokeLinecap="round" />
          <path d="M36 66 A14 14 0 0 1 64 66" fill="none" stroke="#48a4dc" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
    case 'kupu_terbang':
      return (
        <svg viewBox="0 0 100 90" className={className} aria-label="Kupu-Kupu">
          <ellipse cx="32" cy="36" rx="20" ry="18" fill="#f68ca6" stroke="#b54461" strokeWidth="3" />
          <ellipse cx="68" cy="36" rx="20" ry="18" fill="#f68ca6" stroke="#b54461" strokeWidth="3" />
          <ellipse cx="34" cy="60" rx="14" ry="13" fill="#ffd15c" stroke="#c28e12" strokeWidth="2.8" />
          <ellipse cx="66" cy="60" rx="14" ry="13" fill="#ffd15c" stroke="#c28e12" strokeWidth="2.8" />
          <rect x="45" y="24" width="10" height="44" rx="5" fill="#5e4028" />
          <path d="M47 24 Q40 12 34 14 M53 24 Q60 12 66 14" fill="none" stroke="#5e4028" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'kue_pesta':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Kue Pesta">
          <rect x="47" y="16" width="6" height="16" rx="2" fill="#48a4dc" />
          <path d="M50 8 Q56 14 50 18 Q44 14 50 8 Z" fill="#f7c531" />
          <path d="M26 52 Q50 22 74 52 Z" fill="#ff9eb1" stroke="#b94c66" strokeWidth="3" />
          <path d="M28 52 L34 80 L66 80 L72 52 Z" fill="#f5c989" stroke="#9e6d2c" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="42" cy="40" r="3" fill="#ffffff" />
          <circle cx="58" cy="42" r="3" fill="#f7c531" />
          <circle cx="50" cy="34" r="3.5" fill="#e85d56" />
        </svg>
      );
    case 'mahkota_juara':
      return (
        <svg viewBox="0 0 100 90" className={className} aria-label="Mahkota Juara">
          <path
            d="M14 68 L18 28 L38 46 L50 16 L62 46 L82 28 L86 68 Z"
            fill="#f7c531"
            stroke="#b8840c"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect x="14" y="64" width="72" height="12" rx="4" fill="#f5a623" stroke="#b8840c" strokeWidth="3" />
          <circle cx="50" cy="50" r="5" fill="#e85d56" />
          <circle cx="31" cy="56" r="4" fill="#3fa2d6" />
          <circle cx="69" cy="56" r="4" fill="#4e9a45" />
        </svg>
      );
  }
}

/**
 * Pure CSS-animated fluttering butterfly & subtle meadow sparkles
 */
export function LivingMeadowOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Gentle fluttering butterfly top-left */}
      <div className="anim-butterfly absolute left-[12%] top-[16%] opacity-85">
        <svg viewBox="0 0 40 32" className="w-9 h-7 anim-wing">
          <ellipse cx="13" cy="14" rx="10" ry="9" fill="#ffd15c" stroke="#c28e12" strokeWidth="1.5" />
          <ellipse cx="27" cy="14" rx="10" ry="9" fill="#ffd15c" stroke="#c28e12" strokeWidth="1.5" />
          <rect x="18.5" y="7" width="3" height="18" rx="1.5" fill="#5e4028" />
        </svg>
      </div>

      {/* Second tiny pink butterfly */}
      <div
        className="anim-butterfly absolute right-[18%] top-[24%] opacity-80"
        style={{ animationDelay: '-6s', animationDuration: '17s' }}
      >
        <svg viewBox="0 0 40 32" className="w-7 h-6 anim-wing">
          <ellipse cx="13" cy="14" rx="10" ry="9" fill="#ff9eb5" stroke="#c44a6a" strokeWidth="1.5" />
          <ellipse cx="27" cy="14" rx="10" ry="9" fill="#ff9eb5" stroke="#c44a6a" strokeWidth="1.5" />
          <rect x="18.5" y="7" width="3" height="18" rx="1.5" fill="#5e4028" />
        </svg>
      </div>
    </div>
  );
}

const CONFETTI_COLORS = ['#f7c531', '#e85d56', '#3fa2d6', '#4e9a45', '#f59138', '#f48096'];

/**
 * Compositor-only confetti burst on correct answer / celebration
 */
export function ConfettiBurst({ activeKey }: { activeKey: number }) {
  if (activeKey === 0) return null;
  const pieces = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const dist = 70 + (i % 3) * 45;
    const tx = `${Math.round(Math.cos(angle) * dist)}px`;
    const ty = `${Math.round(Math.sin(angle) * dist - 40)}px`;
    const rot = `${(i % 2 === 0 ? 1 : -1) * (160 + i * 25)}deg`;
    return {
      id: i,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      tx,
      ty,
      rot,
      isCircle: i % 3 === 0,
    };
  });

  return (
    <div
      key={activeKey}
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`anim-confetti absolute h-3.5 w-3.5 ${p.isCircle ? 'rounded-full' : 'rounded-sm'}`}
          style={{
            backgroundColor: p.color,
            '--tx': p.tx,
            '--ty': p.ty,
            '--rot': p.rot,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
