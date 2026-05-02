import React, { useState, useEffect } from 'react';
import { Phase } from '@/hooks/useTimer';
import { motion } from 'framer-motion';

interface TurtleSceneProps {
  phase: Phase;
  progress: number;
  isRunning: boolean;
}

export function TurtleScene({ phase, progress, isRunning }: TurtleSceneProps) {
  const startX = 68;
  const endX = 8;
  const currentX = startX - (progress * (startX - endX));

  const isSleeping = phase === 'break' || phase === 'idle';
  const isWalking  = phase === 'study' && isRunning;
  const isHappy    = phase === 'complete';

  const [legAlt, setLegAlt] = useState(false);
  useEffect(() => {
    if (!isWalking) return;
    const id = setInterval(() => setLegAlt(p => !p), 340);
    return () => clearInterval(id);
  }, [isWalking]);

  return (
    <div
      className="relative w-full overflow-hidden border-b-4 border-foreground"
      style={{
        height: 300,
        background: 'linear-gradient(to bottom, #38bdf8 0%, #7dd3fc 44%, #bae6fd 58%, #4ade80 58%, #16a34a 70%, #15803d 70%, #14532d 100%)',
      }}
    >
      {/* Sky stars */}
      {[[10,14],[90,26],[210,10],[350,20],[500,8],[630,28],[740,12],[900,22]].map(([x,y],i) => (
        <div key={i} className="absolute w-1 h-1 bg-white" style={{ left: x, top: y, opacity: 0.65 }} />
      ))}

      {/* Sun */}
      <div className="absolute" style={{ top: 14, right: 48 }}>
        <PixelSun />
      </div>

      {/* Clouds */}
      <div className="absolute animate-cloud-slow" style={{ top: 24, left: '2%' }}>
        <PixelCloud w={108} h={44} />
      </div>
      <div className="absolute animate-cloud" style={{ top: 50, left: '40%' }}>
        <PixelCloud w={76} h={32} />
      </div>
      <div className="absolute animate-cloud-fast" style={{ top: 10, left: '65%' }}>
        <PixelCloud w={120} h={52} />
      </div>

      {/* Trees */}
      <div className="absolute" style={{ bottom: 84, left: 16 }}><PixelTree /></div>
      <div className="absolute" style={{ bottom: 84, left: '25%' }}><PixelTree small /></div>
      <div className="absolute" style={{ bottom: 84, left: '53%' }}><PixelTree /></div>
      <div className="absolute" style={{ bottom: 84, right: 14 }}><PixelTree small /></div>

      {/* Flowers */}
      {([[64,'#f472b6'],[148,'#fbbf24'],[280,'#a78bfa'],[440,'#ec4899'],[600,'#fbbf24'],[760,'#e879f9']] as [number,string][]).map(([x,c],i) => (
        <div key={i} className="absolute" style={{ bottom: 74, left: x }}><PixelFlower color={c} /></div>
      ))}

      {/* Ground checkerboard strip */}
      <div className="absolute w-full flex overflow-hidden" style={{ bottom: 60, height: 18 }}>
        {Array.from({ length: 80 }).map((_,i) => (
          <div key={i} style={{ flex: 1, background: i%2===0 ? '#22c55e' : '#4ade80' }} />
        ))}
      </div>

      {/* Flags */}
      <div className="absolute" style={{ bottom: 76, right: '8%' }}><Flag type="start" /></div>
      <div className="absolute" style={{ bottom: 76, left: '6%' }}><Flag type="finish" /></div>

      {/* Turtle */}
      <motion.div
        className="absolute"
        style={{ bottom: 60 }}
        initial={{ left: `${startX}%` }}
        animate={{ left: `${currentX}%` }}
        transition={{ ease: 'linear', duration: 0.8 }}
      >
        <div className={`relative ${isWalking ? 'animate-walk' : ''} ${isHappy ? 'animate-bounce' : ''}`}>
          <TurtleSvg isSleeping={isSleeping} isHappy={isHappy} legAlt={legAlt} />

          {/* Zzz */}
          {isSleeping && !isHappy && (
            <motion.div
              className="absolute font-display select-none pointer-events-none"
              style={{ top: -18, right: -8, fontSize: 9, color: '#0c4a6e', letterSpacing: 2 }}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: [0, 1, 1, 0], y: [-2, -18] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
            >
              Zz
            </motion.div>
          )}

          {/* Confetti */}
          {isHappy && (
            <div className="absolute pointer-events-none" style={{ top: -48, left: -24, width: 140, height: 80 }}>
              {([[8,6,'#ec4899',0.1],[28,0,'#fbbf24',0.3],[52,10,'#60a5fa',0.2],[68,0,'#4ade80',0.4],[88,8,'#f87171',0.15],[104,0,'#a78bfa',0.25],[16,28,'#fde047',0.35]] as [number,number,string,number][]).map(([l,t,c,d],i) => (
                <div key={i} className="absolute w-3 h-3 animate-ping" style={{ left: l, top: t, background: c, animationDelay: `${d}s` }} />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────── Pixel Sun ─────────── */
function PixelSun() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" style={{ imageRendering: 'pixelated' }}>
      <rect x="22" y="0"  w="8" width="8"  height="8"  fill="#fbbf24" />
      <rect x="22" y="44" width="8"  height="8"  fill="#fbbf24" />
      <rect x="0"  y="22" width="8"  height="8"  fill="#fbbf24" />
      <rect x="44" y="22" width="8"  height="8"  fill="#fbbf24" />
      <rect x="6"  y="6"  width="8"  height="8"  fill="#fcd34d" />
      <rect x="38" y="6"  width="8"  height="8"  fill="#fcd34d" />
      <rect x="6"  y="38" width="8"  height="8"  fill="#fcd34d" />
      <rect x="38" y="38" width="8"  height="8"  fill="#fcd34d" />
      <rect x="10" y="10" width="32" height="32" fill="#fde047" />
      <rect x="14" y="6"  width="24" height="40" fill="#fde047" />
      <rect x="6"  y="14" width="40" height="24" fill="#fde047" />
      <rect x="14" y="14" width="24" height="24" fill="#facc15" />
      <rect x="16" y="16" width="8"  height="6"  fill="#fef9c3" />
    </svg>
  );
}

/* ─────────── Pixel Cloud ─────────── */
function PixelCloud({ w, h }: { w: number; h: number }) {
  return (
    <svg width={w} height={h} viewBox="0 0 64 28" style={{ imageRendering: 'pixelated' }}>
      <rect x="8"  y="16" width="48" height="12" fill="white" />
      <rect x="4"  y="12" width="56" height="16" fill="white" />
      <rect x="12" y="8"  width="40" height="12" fill="white" />
      <rect x="20" y="4"  width="24" height="8"  fill="white" />
      <rect x="0"  y="16" width="8"  height="8"  fill="white" />
      <rect x="56" y="16" width="8"  height="8"  fill="white" />
      <rect x="8"  y="22" width="48" height="4"  fill="#dbeafe" />
      <rect x="16" y="6"  width="8"  height="4"  fill="#eff6ff" />
    </svg>
  );
}

/* ─────────── Pixel Tree ─────────── */
function PixelTree({ small }: { small?: boolean }) {
  const sc = small ? 0.72 : 1;
  return (
    <svg width={Math.round(44*sc)} height={Math.round(68*sc)} viewBox="0 0 44 68" style={{ imageRendering: 'pixelated' }}>
      <rect x="18" y="50" width="8"  height="18" fill="#92400e" />
      <rect x="16" y="46" width="12" height="8"  fill="#78350f" />
      <rect x="4"  y="34" width="36" height="16" fill="#166534" />
      <rect x="0"  y="38" width="44" height="8"  fill="#15803d" />
      <rect x="8"  y="18" width="28" height="18" fill="#16a34a" />
      <rect x="4"  y="22" width="36" height="8"  fill="#15803d" />
      <rect x="14" y="6"  width="16" height="14" fill="#22c55e" />
      <rect x="10" y="10" width="24" height="6"  fill="#16a34a" />
      <rect x="18" y="0"  width="8"  height="8"  fill="#4ade80" />
      <rect x="20" y="1"  width="3"  height="3"  fill="#86efac" />
    </svg>
  );
}

/* ─────────── Pixel Flower ─────────── */
function PixelFlower({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" style={{ imageRendering: 'pixelated' }}>
      <rect x="6" y="0" width="2" height="4" fill={color} />
      <rect x="0" y="6" width="4" height="2" fill={color} />
      <rect x="10" y="6" width="4" height="2" fill={color} />
      <rect x="6" y="10" width="2" height="4" fill={color} />
      <rect x="2" y="2" width="4" height="4" fill={color} />
      <rect x="8" y="2" width="4" height="4" fill={color} />
      <rect x="2" y="8" width="4" height="4" fill={color} />
      <rect x="8" y="8" width="4" height="4" fill={color} />
      <rect x="4" y="4" width="6" height="6" fill="#fef08a" />
      <rect x="6" y="6" width="2" height="2" fill="white" />
    </svg>
  );
}

/* ─────────── Flag ─────────── */
function Flag({ type }: { type: 'start' | 'finish' }) {
  return (
    <svg width="28" height="72" viewBox="0 0 28 72" style={{ imageRendering: 'pixelated' }}>
      <rect x="12" y="0" width="4" height="72" fill="#6b7280" />
      <rect x="13" y="0" width="2" height="72" fill="#9ca3af" />
      {type === 'start' ? (
        <>
          <rect x="0"  y="0"  width="12" height="22" fill="white" />
          <rect x="0"  y="0"  width="6"  height="8"  fill="#111827" />
          <rect x="6"  y="8"  width="6"  height="8"  fill="#111827" />
          <rect x="0"  y="16" width="6"  height="6"  fill="#111827" />
          <rect x="0"  y="20" width="12" height="2"  fill="#374151" />
        </>
      ) : (
        <>
          <rect x="16" y="0"  width="12" height="22" fill="#fbbf24" />
          <rect x="16" y="0"  width="12" height="2"  fill="#d97706" />
          <rect x="16" y="20" width="12" height="2"  fill="#d97706" />
          <rect x="20" y="4"  width="4"  height="2"  fill="white" />
          <rect x="22" y="2"  width="2"  height="2"  fill="white" />
          <rect x="18" y="6"  width="8"  height="2"  fill="white" />
          <rect x="20" y="8"  width="4"  height="2"  fill="white" />
          <rect x="18" y="10" width="2"  height="4"  fill="white" />
          <rect x="24" y="10" width="2"  height="4"  fill="white" />
          <rect x="20" y="10" width="4"  height="4"  fill="white" />
        </>
      )}
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   TURTLE  –  Proper pixel-art turtle character
   Canvas: 112 × 76 px  (each "pixel" = 4 SVG units)
   Turtle faces LEFT.  Walking: legs alternate between two poses.
   ───────────────────────────────────────────────────────────── */
function TurtleSvg({
  isSleeping, isHappy, legAlt
}: { isSleeping: boolean; isHappy: boolean; legAlt: boolean }) {

  /* Color palette */
  const skHL  = '#86efac'; // skin highlight
  const sk    = '#4ade80'; // skin light
  const skMid = '#22c55e'; // skin mid
  const skDk  = '#16a34a'; // skin dark / shadow
  const shHL  = '#bbf7d0'; // shell highlight (top glint)
  const shLt  = '#22c55e'; // shell light ridge
  const shMd  = '#16a34a'; // shell base color
  const shDk  = '#15803d'; // shell dark face
  const shPt  = '#14532d'; // shell pattern cells
  const ol    = '#052e16'; // dark outline (very dark green)
  const ey    = '#052e16'; // eye pupil
  const eyHL  = '#ffffff'; // eye shine

  /* Walking leg offsets */
  const fLegY = legAlt ? 68 : 72; // front legs
  const bLegY = legAlt ? 72 : 68; // back legs
  const fLegH = legAlt ? 16 : 12;
  const bLegH = legAlt ? 12 : 16;

  return (
    <svg
      width="112" height="80"
      viewBox="0 0 112 80"
      style={{ imageRendering: 'pixelated' }}
    >
      {/* ── TAIL (right side) ── */}
      <rect x="94"  y="38" width="14" height="8"  fill={skDk} />
      <rect x="98"  y="30" width="10" height="12" fill={skMid} />
      <rect x="102" y="24" width="8"  height="10" fill={sk}   />
      <rect x="104" y="22" width="6"  height="4"  fill={skHL} />

      {/* ── SHELL ──
          Staircase dome: widest at middle, narrowing top & bottom.
          Drawn light→dark so highlights show above fill.        */}
      {/* Bottom base strip */}
      <rect x="24"  y="56" width="76" height="8"  fill={shDk} />
      {/* Lower mid */}
      <rect x="20"  y="48" width="80" height="12" fill={shMd} />
      {/* Main wide body */}
      <rect x="18"  y="24" width="82" height="28" fill={shMd} />
      {/* Upper mid */}
      <rect x="20"  y="16" width="78" height="12" fill={shDk} />
      {/* Upper narrow */}
      <rect x="24"  y="10" width="70" height="10" fill={shDk} />
      {/* Top peak */}
      <rect x="32"  y="6"  width="54" height="8"  fill={shDk} />
      <rect x="40"  y="2"  width="36" height="6"  fill={shDk} />

      {/* Staircase left edge (dark shadow) */}
      <rect x="18"  y="24" width="4"  height="40" fill={shPt} />
      <rect x="20"  y="16" width="4"  height="8"  fill={shPt} />
      <rect x="24"  y="10" width="4"  height="6"  fill={shPt} />
      <rect x="32"  y="6"  width="4"  height="4"  fill={shPt} />

      {/* Staircase right edge */}
      <rect x="96"  y="24" width="4"  height="40" fill={shPt} />
      <rect x="94"  y="16" width="4"  height="8"  fill={shPt} />
      <rect x="90"  y="10" width="4"  height="6"  fill={shPt} />
      <rect x="82"  y="6"  width="4"  height="4"  fill={shPt} />

      {/* Shell hex-pattern cells (3 rows × 5 columns) */}
      {/* Row A y=16 */}
      {[28,42,56,70,84].map(x => <rect key={x} x={x} y="16" width="10" height="10" fill={shPt} />)}
      {/* Row B y=28 (offset) */}
      {[34,48,62,76,90].map(x => <rect key={x} x={x} y="28" width="10" height="10" fill={shPt} />)}
      {/* Row C y=40 */}
      {[28,42,56,70,84].map(x => <rect key={x} x={x} y="40" width="10" height="10" fill={shPt} />)}

      {/* Inter-row light ridges */}
      <rect x="20" y="26" width="78" height="2"  fill={shLt} />
      <rect x="20" y="38" width="78" height="2"  fill={shLt} />
      <rect x="20" y="50" width="78" height="2"  fill={shLt} />

      {/* Shell highlight – top-left glint */}
      <rect x="34" y="8"  width="20" height="6"  fill={shHL} />
      <rect x="26" y="14" width="16" height="4"  fill={shHL} />
      <rect x="22" y="18" width="10" height="4"  fill={shHL} />

      {/* ── BELLY (underside) ── */}
      <rect x="22"  y="62" width="74" height="8"  fill={sk}   />
      <rect x="22"  y="64" width="74" height="2"  fill={skHL} />

      {/* ── NECK ── */}
      <rect x="14"  y="38" width="10" height="22" fill={skDk} />
      <rect x="16"  y="34" width="8"  height="10" fill={skMid}/>
      <rect x="18"  y="40" width="6"  height="18" fill={skMid}/>

      {/* ── HEAD ──
          Block head with a forward snout, facing left.           */}
      {/* Main head block */}
      <rect x="2"   y="28" width="20" height="26" fill={skMid}/>
      {/* Head top rounding */}
      <rect x="6"   y="24" width="16" height="6"  fill={skMid}/>
      <rect x="2"   y="26" width="4"  height="4"  fill={skMid}/>
      {/* Snout forward (lighter) */}
      <rect x="0"   y="34" width="6"  height="14" fill={sk}   />
      {/* Head top highlight */}
      <rect x="8"   y="25" width="10" height="4"  fill={sk}   />
      {/* Chin */}
      <rect x="4"   y="50" width="18" height="4"  fill={skDk} />

      {/* ── EYE ── */}
      {isSleeping ? (
        /* Sleeping – closed horizontal lines */
        <>
          <rect x="6"  y="33" width="12" height="3" fill={ol}  />
          <rect x="5"  y="36" width="14" height="2" fill={ol}  />
        </>
      ) : isHappy ? (
        /* Happy – arc up, sparkle */
        <>
          <rect x="6"  y="36" width="12" height="4" fill={ol}  />
          <rect x="4"  y="31" width="4"  height="6" fill={ol}  />
          <rect x="18" y="31" width="4"  height="6" fill={ol}  />
          <rect x="7"  y="38" width="2"  height="2" fill={eyHL}/>
          {/* smile */}
          <rect x="2"  y="48" width="2"  height="2" fill={ol}  />
          <rect x="4"  y="50" width="12" height="2" fill={ol}  />
          <rect x="16" y="48" width="2"  height="2" fill={ol}  />
        </>
      ) : (
        /* Normal big square eye with shine */
        <>
          <rect x="6"  y="28" width="12" height="12" fill={ol}  />
          <rect x="8"  y="30" width="8"  height="8"  fill={ey}  />
          <rect x="8"  y="30" width="4"  height="4"  fill="#1a5c3a"/>
          <rect x="8"  y="30" width="3"  height="3"  fill={eyHL} />
        </>
      )}

      {/* Nostril */}
      <rect x="1"  y="44"  width="2"  height="2"  fill={skDk} />

      {/* ── LEGS ──
          Two visible legs below shell.  Alternate Y pos for walk. */}
      {/* Front legs (near head) */}
      <rect x="22"  y={fLegY}       width="14"  height={fLegH}     fill={ol}   />
      <rect x="24"  y={fLegY+2}     width="10"  height={fLegH-4}   fill={skDk} />
      <rect x="26"  y={fLegY+4}     width="8"   height={fLegH-8}   fill={skMid}/>
      {/* Front foot */}
      <rect x="20"  y={fLegY+fLegH-4} width="18" height="4"        fill={skDk} />

      {/* Back legs (near tail) */}
      <rect x="74"  y={bLegY}       width="14"  height={bLegH}     fill={ol}   />
      <rect x="76"  y={bLegY+2}     width="10"  height={bLegH-4}   fill={skDk} />
      <rect x="78"  y={bLegY+4}     width="8"   height={bLegH-8}   fill={skMid}/>
      {/* Back foot */}
      <rect x="72"  y={bLegY+bLegH-4} width="18" height="4"        fill={skDk} />

      {/* Inner belly between legs */}
      <rect x="36"  y="70" width="38" height="6" fill={skHL} />
    </svg>
  );
}
