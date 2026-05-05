import React, { useState, useEffect } from 'react';
import { Phase } from '@/hooks/useTimer';
import { motion } from 'framer-motion';

interface TurtleSceneProps {
  phase: Phase;
  progress: number;
  isRunning: boolean;
}

export function TurtleScene({ phase, progress, isRunning }: TurtleSceneProps) {
  const startX = 70;
  const endX   = 6;
  const currentX = startX - progress * (startX - endX);

  const isSleeping = phase === 'break' || phase === 'idle';
  const isWalking  = phase === 'study' && isRunning;
  const isHappy    = phase === 'complete';

  const [legAlt, setLegAlt] = useState(false);
  useEffect(() => {
    if (!isWalking) { setLegAlt(false); return; }
    const id = setInterval(() => setLegAlt(p => !p), 380);
    return () => clearInterval(id);
  }, [isWalking]);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: 'var(--scene-h, 220px)',
        background: 'linear-gradient(180deg, #bfdbfe 0%, #dbeafe 52%, #bbf7d0 52%, #86efac 72%, #4ade80 72%, #22c55e 100%)',
      }}
    >
      {/* Sun */}
      <div className="absolute" style={{ top: 14, right: 40 }}>
        <CuteSun />
      </div>

      {/* Clouds */}
      <div className="absolute animate-cloud-slow" style={{ top: 18, left: '0%' }}>
        <CuteCloud scale={1} />
      </div>
      <div className="absolute animate-cloud" style={{ top: 36, left: '45%' }}>
        <CuteCloud scale={0.75} />
      </div>

      {/* Ground bushes */}
      <div className="absolute" style={{ bottom: 52, left: 24 }}><Bush /></div>
      <div className="absolute" style={{ bottom: 52, left: '30%' }}><Bush small /></div>
      <div className="absolute" style={{ bottom: 52, left: '58%' }}><Bush /></div>
      <div className="absolute" style={{ bottom: 52, right: 18 }}><Bush small /></div>

      {/* Flowers */}
      {([[56,'#f9a8d4'],[160,'#fde68a'],[300,'#c4b5fd'],[470,'#fda4af'],[640,'#a5f3fc'],[800,'#fde68a']] as [number,string][]).map(([x,c],i) => (
        <div key={i} className="absolute" style={{ bottom: 44, left: x }}><Flower color={c} /></div>
      ))}

      {/* Ground strip (checker) */}
      <div className="absolute w-full flex overflow-hidden" style={{ bottom: 34, height: 14 }}>
        {Array.from({ length: 64 }).map((_,i) => (
          <div key={i} style={{ flex: 1, background: i%2===0 ? '#4ade80' : '#86efac' }} />
        ))}
      </div>

      {/* Path dots */}
      <div className="absolute w-full flex justify-around items-center px-20" style={{ bottom: 24, height: 8 }}>
        {Array.from({ length: 10 }).map((_,i) => (
          <div key={i} className="w-2 h-2" style={{ background: '#d1fae5' }} />
        ))}
      </div>

      {/* Flags */}
      <div className="absolute" style={{ bottom: 46, right: '7%' }}><SimpleFlag type="start" /></div>
      <div className="absolute" style={{ bottom: 46, left: '5%' }}><SimpleFlag type="finish" /></div>

      {/* Turtle */}
      <motion.div
        className="absolute"
        style={{ bottom: 32 }}
        initial={{ left: `${startX}%` }}
        animate={{ left: `${currentX}%` }}
        transition={{ ease: 'linear', duration: 0.8 }}
      >
        <div className={isWalking ? 'animate-walk' : isHappy ? 'animate-bounce' : ''}>
          <CuteTurtle isSleeping={isSleeping} isHappy={isHappy} legAlt={legAlt} />
        </div>

        {/* Zzz */}
        {isSleeping && !isHappy && (
          <motion.div
            className="absolute font-display select-none pointer-events-none"
            style={{ top: -16, right: -10, fontSize: 8, color: '#7dd3fc', letterSpacing: 1 }}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: [0, -16] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeOut' }}
          >
            Zz
          </motion.div>
        )}

        {/* Confetti */}
        {isHappy && (
          <div className="absolute pointer-events-none" style={{ top: -40, left: -16, width: 120, height: 70 }}>
            {([[8,4,'#fca5a5',0.1],[24,0,'#fde68a',0.3],[44,8,'#93c5fd',0.2],[60,0,'#86efac',0.4],[80,6,'#f9a8d4',0.15],[96,0,'#c4b5fd',0.25]] as [number,number,string,number][]).map(([l,t,c,d],i) => (
              <div key={i} className="absolute w-2 h-2 animate-ping" style={{ left: l, top: t, background: c, animationDelay: `${d}s` }} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

/* ── Cute simple sun ── */
function CuteSun() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" style={{ imageRendering: 'pixelated' }}>
      {/* Rays */}
      <rect x="18" y="0"  width="8" height="8" fill="#fcd34d" />
      <rect x="18" y="36" width="8" height="8" fill="#fcd34d" />
      <rect x="0"  y="18" width="8" height="8" fill="#fcd34d" />
      <rect x="36" y="18" width="8" height="8" fill="#fcd34d" />
      <rect x="4"  y="4"  width="8" height="8" fill="#fde68a" />
      <rect x="32" y="4"  width="8" height="8" fill="#fde68a" />
      <rect x="4"  y="32" width="8" height="8" fill="#fde68a" />
      <rect x="32" y="32" width="8" height="8" fill="#fde68a" />
      {/* Body */}
      <rect x="8"  y="8"  width="28" height="28" fill="#fef08a" />
      <rect x="12" y="4"  width="20" height="36" fill="#fef08a" />
      <rect x="4"  y="12" width="36" height="20" fill="#fef08a" />
      <rect x="10" y="10" width="24" height="24" fill="#fde047" />
      {/* Smile */}
      <rect x="14" y="20" width="4"  height="2"  fill="#ca8a04" />
      <rect x="26" y="20" width="4"  height="2"  fill="#ca8a04" />
      <rect x="16" y="24" width="12" height="2"  fill="#ca8a04" />
      {/* Shine */}
      <rect x="14" y="12" width="6"  height="4"  fill="#fefce8" />
    </svg>
  );
}

/* ── Simple puffy cloud ── */
function CuteCloud({ scale }: { scale: number }) {
  const w = Math.round(96 * scale);
  const h = Math.round(40 * scale);
  return (
    <svg width={w} height={h} viewBox="0 0 96 40" style={{ imageRendering: 'pixelated' }}>
      <rect x="16" y="24" width="64" height="16" fill="white" />
      <rect x="8"  y="16" width="80" height="24" fill="white" />
      <rect x="20" y="8"  width="56" height="20" fill="white" />
      <rect x="32" y="0"  width="32" height="16" fill="white" />
      <rect x="0"  y="24" width="16" height="8"  fill="white" />
      <rect x="80" y="24" width="16" height="8"  fill="white" />
      {/* Shadow */}
      <rect x="16" y="32" width="64" height="4"  fill="#e0f2fe" />
      {/* Highlight */}
      <rect x="28" y="4"  width="12" height="4"  fill="#f0f9ff" />
    </svg>
  );
}

/* ── Rounded bush (simpler than tree) ── */
function Bush({ small }: { small?: boolean }) {
  const s = small ? 0.7 : 1;
  const W = Math.round(36*s), H = Math.round(28*s);
  return (
    <svg width={W} height={H} viewBox="0 0 36 28" style={{ imageRendering: 'pixelated' }}>
      <rect x="12" y="20" width="12" height="8"  fill="#15803d" />
      <rect x="4"  y="12" width="28" height="16" fill="#22c55e" />
      <rect x="0"  y="16" width="36" height="8"  fill="#16a34a" />
      <rect x="8"  y="4"  width="20" height="16" fill="#4ade80" />
      <rect x="4"  y="8"  width="28" height="8"  fill="#22c55e" />
      <rect x="14" y="0"  width="8"  height="8"  fill="#86efac" />
      <rect x="16" y="2"  width="4"  height="4"  fill="#bbf7d0" />
    </svg>
  );
}

/* ── Simple 5-petal flower ── */
function Flower({ color }: { color: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" style={{ imageRendering: 'pixelated' }}>
      <rect x="5" y="0" width="2" height="4"  fill={color} />
      <rect x="5" y="8" width="2" height="4"  fill={color} />
      <rect x="0" y="5" width="4" height="2"  fill={color} />
      <rect x="8" y="5" width="4" height="2"  fill={color} />
      <rect x="2" y="2" width="3" height="3"  fill={color} />
      <rect x="7" y="2" width="3" height="3"  fill={color} />
      <rect x="2" y="7" width="3" height="3"  fill={color} />
      <rect x="7" y="7" width="3" height="3"  fill={color} />
      <rect x="4" y="4" width="4" height="4"  fill="#fef9c3" />
      <rect x="5" y="5" width="2" height="2"  fill="white"   />
    </svg>
  );
}

/* ── Simple flag ── */
function SimpleFlag({ type }: { type: 'start' | 'finish' }) {
  return (
    <svg width="20" height="52" viewBox="0 0 20 52" style={{ imageRendering: 'pixelated' }}>
      {/* Pole */}
      <rect x="8" y="0" width="4" height="52" fill="#9ca3af" />
      <rect x="9" y="0" width="2" height="52" fill="#d1d5db" />
      {type === 'start' ? (
        /* Black & white check */
        <>
          <rect x="0"  y="0" width="8"  height="18" fill="white" />
          <rect x="0"  y="0" width="4"  height="6"  fill="#374151" />
          <rect x="4"  y="6" width="4"  height="6"  fill="#374151" />
          <rect x="0"  y="12" width="4" height="6"  fill="#374151" />
        </>
      ) : (
        /* Yellow star flag */
        <>
          <rect x="12" y="0"  width="8"  height="18" fill="#fbbf24" />
          <rect x="14" y="3"  width="4"  height="2"  fill="white"   />
          <rect x="15" y="1"  width="2"  height="4"  fill="white"   />
          <rect x="13" y="5"  width="6"  height="2"  fill="white"   />
          <rect x="14" y="7"  width="4"  height="2"  fill="white"   />
          <rect x="13" y="9"  width="2"  height="3"  fill="white"   />
          <rect x="19" y="9"  width="2"  height="3"  fill="white"   />
          <rect x="15" y="9"  width="4"  height="3"  fill="white"   />
        </>
      )}
    </svg>
  );
}

/* ─────────────────────────────────────────────────────
   CUTE TURTLE  — simple, clear, adorable
   viewBox 0 0 60 48,  rendered width=120 height=96
   Faces LEFT.  legAlt toggles walk cycle.
───────────────────────────────────────────────────── */
function CuteTurtle({
  isSleeping, isHappy, legAlt
}: { isSleeping: boolean; isHappy: boolean; legAlt: boolean }) {

  const shellA = '#6ee7b7'; // shell light
  const shellB = '#10b981'; // shell mid
  const shellC = '#059669'; // shell edge / lines
  const skinA  = '#a7f3d0'; // skin light
  const skinB  = '#6ee7b7'; // skin mid
  const skinC  = '#10b981'; // skin dark
  const ol     = '#065f46'; // outline
  const eyeC   = '#134e4a'; // eye
  const eyeHL  = '#ffffff'; // shine

  const fY = legAlt ? 40 : 43; // front leg y
  const bY = legAlt ? 43 : 40; // back leg y

  return (
    <svg
      width="120" height="96"
      viewBox="0 0 60 48"
      style={{ imageRendering: 'pixelated' }}
    >
      {/* ── TAIL ── */}
      <rect x="48" y="19" width="8"  height="6"  fill={skinC} />
      <rect x="50" y="15" width="7"  height="7"  fill={skinB} />
      <rect x="53" y="12" width="5"  height="5"  fill={skinA} />

      {/* ── SHELL outer border ── */}
      <rect x="14" y="3"  width="36" height="2"  fill={ol} />
      <rect x="11" y="5"  width="38" height="2"  fill={ol} />
      <rect x="9"  y="7"  width="40" height="24" fill={ol} />
      <rect x="11" y="31" width="38" height="2"  fill={ol} />
      <rect x="14" y="33" width="36" height="2"  fill={ol} />

      {/* ── SHELL fill ── */}
      <rect x="16" y="4"  width="28" height="2"  fill={shellB} />
      <rect x="13" y="6"  width="34" height="2"  fill={shellB} />
      <rect x="11" y="8"  width="36" height="22" fill={shellA} />
      <rect x="13" y="30" width="34" height="2"  fill={shellB} />
      <rect x="16" y="32" width="28" height="2"  fill={shellB} />

      {/* ── SHELL PATTERN — simple window pane ── */}
      {/* Vertical center divider */}
      <rect x="28" y="6"  width="2"  height="26" fill={shellC} />
      {/* Horizontal dividers */}
      <rect x="11" y="14" width="36" height="2"  fill={shellC} />
      <rect x="11" y="22" width="36" height="2"  fill={shellC} />
      {/* Left edge dark */}
      <rect x="11" y="8"  width="2"  height="22" fill={shellC} />
      <rect x="45" y="8"  width="2"  height="22" fill={shellC} />

      {/* ── SHELL HIGHLIGHT ── */}
      <rect x="15" y="6"  width="8"  height="4"  fill="#d1fae5" />
      <rect x="13" y="10" width="6"  height="4"  fill="#d1fae5" />

      {/* ── BELLY ── */}
      <rect x="11" y="32" width="36" height="6"  fill={skinA}  />
      <rect x="13" y="33" width="32" height="2"  fill="#d1fae5" />

      {/* ── NECK ── */}
      <rect x="7"  y="19" width="6"  height="14" fill={skinC}  />
      <rect x="8"  y="18" width="5"  height="14" fill={skinB}  />

      {/* ── HEAD ── */}
      {/* Outline */}
      <rect x="0"  y="14" width="12" height="16" fill={ol}    />
      <rect x="2"  y="12" width="10" height="4"  fill={ol}    />
      <rect x="0"  y="18" width="2"  height="10" fill={ol}    />
      {/* Fill */}
      <rect x="1"  y="15" width="10" height="13" fill={skinB} />
      <rect x="3"  y="13" width="8"  height="4"  fill={skinB} />
      <rect x="1"  y="19" width="3"  height="7"  fill={skinA} />
      {/* Snout highlight */}
      <rect x="0"  y="20" width="3"  height="6"  fill={skinA} />
      {/* Head top highlight */}
      <rect x="4"  y="13" width="6"  height="3"  fill={skinA} />

      {/* ── EYE ── */}
      {isSleeping ? (
        /* Closed — two horizontal lines */
        <>
          <rect x="4"  y="17" width="7"  height="2"  fill={ol}    />
          <rect x="3"  y="19" width="9"  height="1"  fill={ol}    />
        </>
      ) : isHappy ? (
        /* Happy arc + smile */
        <>
          <rect x="4"  y="19" width="6"  height="3"  fill={ol}    />
          <rect x="3"  y="16" width="3"  height="4"  fill={ol}    />
          <rect x="9"  y="16" width="3"  height="4"  fill={ol}    />
          <rect x="5"  y="21" width="2"  height="1"  fill={eyeHL} />
          {/* Smile */}
          <rect x="1"  y="26" width="2"  height="2"  fill={ol}    />
          <rect x="3"  y="28" width="6"  height="2"  fill={ol}    />
          <rect x="9"  y="26" width="2"  height="2"  fill={ol}    />
        </>
      ) : (
        /* Normal round eye with shine */
        <>
          <rect x="4"  y="16" width="6"  height="6"  fill={ol}    />
          <rect x="5"  y="17" width="4"  height="4"  fill={eyeC}  />
          <rect x="5"  y="17" width="2"  height="2"  fill={eyeHL} />
        </>
      )}

      {/* Nostril */}
      <rect x="1" y="24" width="1"  height="1"  fill={skinC} />

      {/* ── LEGS ── */}
      {/* Front legs */}
      <rect x="12" y={fY}   width="6"  height={48-fY}  fill={ol}    />
      <rect x="13" y={fY+1} width="4"  height={46-fY}  fill={skinC} />
      <rect x="14" y={fY+2} width="4"  height={44-fY}  fill={skinB} />
      <rect x="11" y={46}   width="8"  height="2"      fill={skinC} />

      {/* Back legs */}
      <rect x="42" y={bY}   width="6"  height={48-bY}  fill={ol}    />
      <rect x="43" y={bY+1} width="4"  height={46-bY}  fill={skinC} />
      <rect x="44" y={bY+2} width="4"  height={44-bY}  fill={skinB} />
      <rect x="41" y={46}   width="8"  height="2"      fill={skinC} />

      {/* Belly between legs */}
      <rect x="18" y="38" width="24" height="6"  fill="#d1fae5" />
    </svg>
  );
}
