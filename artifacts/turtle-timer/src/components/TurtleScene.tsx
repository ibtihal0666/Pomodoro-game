import React from 'react';
import { Phase } from '@/hooks/useTimer';
import { motion } from 'framer-motion';

interface TurtleSceneProps {
  phase: Phase;
  progress: number;
  isRunning: boolean;
}

export function TurtleScene({ phase, progress, isRunning }: TurtleSceneProps) {
  const startX = 83;
  const endX = 12;
  const currentX = startX - (progress * (startX - endX));

  const isSleeping = phase === 'break' || phase === 'idle';
  const isWalking = phase === 'study' && isRunning;
  const isHappy = phase === 'complete';

  return (
    <div
      className="relative w-full overflow-hidden border-b-4 border-foreground"
      style={{ height: 280, background: 'linear-gradient(to bottom, #7dd3fc 0%, #bae6fd 55%, #86efac 55%, #4ade80 65%, #16a34a 65%, #166534 100%)' }}
    >
      {/* Pixel Sun */}
      <div className="absolute top-6 right-12" style={{ imageRendering: 'pixelated' }}>
        <svg width="48" height="48" viewBox="0 0 48 48" style={{ imageRendering: 'pixelated' }}>
          <rect x="20" y="0" width="8" height="8" fill="#fbbf24" />
          <rect x="40" y="20" width="8" height="8" fill="#fbbf24" />
          <rect x="20" y="40" width="8" height="8" fill="#fbbf24" />
          <rect x="0" y="20" width="8" height="8" fill="#fbbf24" />
          <rect x="36" y="4" width="8" height="8" fill="#fcd34d" />
          <rect x="36" y="36" width="8" height="8" fill="#fcd34d" />
          <rect x="4" y="36" width="8" height="8" fill="#fcd34d" />
          <rect x="4" y="4" width="8" height="8" fill="#fcd34d" />
          <rect x="12" y="12" width="24" height="24" fill="#fef08a" />
          <rect x="16" y="8" width="16" height="32" fill="#fef08a" />
          <rect x="8" y="16" width="32" height="16" fill="#fef08a" />
          <rect x="14" y="14" width="20" height="20" fill="#fde047" />
          <rect x="16" y="16" width="16" height="16" fill="#facc15" />
          <rect x="18" y="18" width="6" height="4" fill="#fef9c3" />
        </svg>
      </div>

      {/* Pixel Clouds */}
      <div className="absolute top-8 animate-cloud-slow" style={{ left: '5%' }}>
        <PixelCloud size={1.2} />
      </div>
      <div className="absolute top-16 animate-cloud" style={{ left: '45%' }}>
        <PixelCloud size={0.85} opacity={0.75} />
      </div>
      <div className="absolute top-4 animate-cloud-fast" style={{ left: '72%' }}>
        <PixelCloud size={1.5} />
      </div>

      {/* Pixel Trees on grass */}
      <div className="absolute" style={{ bottom: 62, left: 28 }}>
        <PixelTree />
      </div>
      <div className="absolute" style={{ bottom: 62, left: '28%' }}>
        <PixelTree small />
      </div>
      <div className="absolute" style={{ bottom: 62, left: '57%' }}>
        <PixelTree />
      </div>
      <div className="absolute" style={{ bottom: 62, right: 24 }}>
        <PixelTree small />
      </div>

      {/* Pixel Flowers on grass strip */}
      <div className="absolute" style={{ bottom: 50, left: 90 }}><PixelFlower color="#f472b6" /></div>
      <div className="absolute" style={{ bottom: 52, left: 200 }}><PixelFlower color="#fbbf24" /></div>
      <div className="absolute" style={{ bottom: 48, left: '45%' }}><PixelFlower color="#a78bfa" /></div>
      <div className="absolute" style={{ bottom: 52, right: 130 }}><PixelFlower color="#f472b6" /></div>
      <div className="absolute" style={{ bottom: 50, right: 60 }}><PixelFlower color="#fbbf24" /></div>

      {/* Flags */}
      <div className="absolute" style={{ bottom: 56, right: '9%' }}>
        <Flag type="start" />
      </div>
      <div className="absolute" style={{ bottom: 56, left: '8%' }}>
        <Flag type="finish" />
      </div>

      {/* Turtle */}
      <motion.div
        className="absolute"
        style={{ bottom: 54 }}
        initial={{ left: `${startX}%` }}
        animate={{ left: `${currentX}%` }}
        transition={{ ease: 'linear', duration: 1 }}
      >
        <div className={`relative ${isWalking ? 'animate-walk' : ''} ${isHappy ? 'animate-bounce' : ''}`}>
          <TurtleSvg isSleeping={isSleeping} isHappy={isHappy} isWalking={isWalking} />

          {isSleeping && !isHappy && (
            <motion.div
              className="absolute font-display text-[10px] text-sky-800 font-bold"
              style={{ top: -24, right: -8 }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: [0, 1, 1, 0], y: -18 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut' }}
            >
              Zz
            </motion.div>
          )}

          {isHappy && (
            <motion.div className="absolute pointer-events-none" style={{ top: -40, left: -24, width: 120, height: 80 }}>
              {[
                { top: 8, left: 8, color: '#ec4899', delay: 0.1 },
                { top: 0, left: 40, color: '#fbbf24', delay: 0.3 },
                { top: 16, left: 72, color: '#60a5fa', delay: 0.2 },
                { top: 28, left: 4, color: '#4ade80', delay: 0.4 },
                { top: 4, left: 88, color: '#f87171', delay: 0.15 },
                { top: 20, left: 52, color: '#a78bfa', delay: 0.35 },
              ].map((c, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 animate-ping"
                  style={{ top: c.top, left: c.left, backgroundColor: c.color, animationDelay: `${c.delay}s` }}
                />
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function PixelCloud({ size = 1, opacity = 1 }: { size?: number; opacity?: number }) {
  const s = size;
  const u = Math.round(8 * s);
  return (
    <svg
      width={u * 10} height={u * 5}
      viewBox="0 0 80 40"
      style={{ imageRendering: 'pixelated', opacity }}
    >
      <rect x="16" y="24" width="48" height="16" fill="white" />
      <rect x="8" y="16" width="64" height="24" fill="white" />
      <rect x="24" y="8" width="32" height="16" fill="white" />
      <rect x="32" y="0" width="16" height="8" fill="white" />
      <rect x="0" y="24" width="16" height="8" fill="white" />
      <rect x="64" y="24" width="16" height="8" fill="white" />
      <rect x="24" y="10" width="8" height="4" fill="#e0f2fe" />
    </svg>
  );
}

function PixelTree({ small }: { small?: boolean }) {
  const scale = small ? 0.75 : 1;
  const w = Math.round(40 * scale);
  const h = Math.round(60 * scale);
  return (
    <svg width={w} height={h} viewBox="0 0 40 60" style={{ imageRendering: 'pixelated' }}>
      <rect x="16" y="44" width="8" height="16" fill="#92400e" />
      <rect x="14" y="40" width="12" height="8" fill="#78350f" />
      <rect x="4" y="28" width="32" height="16" fill="#15803d" />
      <rect x="0" y="32" width="40" height="8" fill="#166534" />
      <rect x="8" y="16" width="24" height="16" fill="#16a34a" />
      <rect x="4" y="20" width="32" height="8" fill="#15803d" />
      <rect x="12" y="8" width="16" height="12" fill="#22c55e" />
      <rect x="8" y="12" width="24" height="4" fill="#16a34a" />
      <rect x="16" y="0" width="8" height="12" fill="#4ade80" />
      <rect x="18" y="2" width="3" height="3" fill="#86efac" />
    </svg>
  );
}

function PixelFlower({ color }: { color: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" style={{ imageRendering: 'pixelated' }}>
      <rect x="4" y="0" width="2" height="2" fill={color} />
      <rect x="0" y="4" width="2" height="2" fill={color} />
      <rect x="8" y="4" width="2" height="2" fill={color} />
      <rect x="4" y="8" width="2" height="2" fill={color} />
      <rect x="3" y="1" width="4" height="8" fill="#fef08a" />
      <rect x="1" y="3" width="8" height="4" fill="#fef08a" />
      <rect x="4" y="4" width="2" height="2" fill="white" />
    </svg>
  );
}

function Flag({ type }: { type: 'start' | 'finish' }) {
  return (
    <svg width="28" height="64" viewBox="0 0 28 64" style={{ imageRendering: 'pixelated' }}>
      <rect x="12" y="0" width="4" height="64" fill="#9ca3af" />
      {type === 'start' ? (
        <>
          <rect x="0" y="0" width="12" height="20" fill="white" />
          <rect x="0" y="0" width="6" height="10" fill="#1e1e1e" />
          <rect x="6" y="10" width="6" height="10" fill="#1e1e1e" />
        </>
      ) : (
        <>
          <rect x="16" y="0" width="12" height="20" fill="#fbbf24" />
          <rect x="19" y="3" width="4" height="4" fill="white" />
          <rect x="17" y="7" width="2" height="2" fill="white" />
          <rect x="23" y="7" width="2" height="2" fill="white" />
          <rect x="19" y="9" width="4" height="2" fill="white" />
          <rect x="21" y="5" width="2" height="2" fill="white" />
        </>
      )}
    </svg>
  );
}

function TurtleSvg({ isSleeping, isHappy, isWalking }: { isSleeping: boolean; isHappy: boolean; isWalking: boolean }) {
  return (
    <svg
      width="80" height="52"
      viewBox="0 0 80 52"
      style={{ imageRendering: 'pixelated', transform: 'scaleX(-1)' }}
    >
      {/* Back legs */}
      <rect x="14" y="38" width="8" height="14" fill="#15803d" />
      <rect x="38" y="38" width="8" height="14" fill="#15803d" />
      {isWalking && (
        <>
          <rect x="14" y="44" width="8" height="8" fill="#16a34a" className="animate-pulse" />
          <rect x="38" y="44" width="8" height="8" fill="#16a34a" className="animate-bounce" />
        </>
      )}

      {/* Tail */}
      <rect x="4" y="30" width="8" height="6" fill="#22c55e" />
      <rect x="0" y="32" width="4" height="4" fill="#16a34a" />

      {/* Shell base (pixel dome) */}
      <rect x="12" y="28" width="44" height="12" fill="#15803d" />
      <rect x="16" y="20" width="36" height="12" fill="#15803d" />
      <rect x="20" y="14" width="28" height="10" fill="#166534" />
      <rect x="24" y="10" width="20" height="8" fill="#166534" />

      {/* Shell highlight strips */}
      <rect x="20" y="14" width="28" height="4" fill="#16a34a" />
      <rect x="24" y="10" width="20" height="4" fill="#16a34a" />

      {/* Shell pattern hexagons (pixel-style) */}
      <rect x="26" y="16" width="10" height="8" fill="#14532d" />
      <rect x="38" y="16" width="10" height="8" fill="#14532d" />
      <rect x="20" y="24" width="10" height="6" fill="#14532d" />
      <rect x="32" y="24" width="10" height="6" fill="#14532d" />
      <rect x="44" y="24" width="8" height="6" fill="#14532d" />

      {/* Shell light sheen */}
      <rect x="28" y="12" width="6" height="4" fill="#4ade80" />

      {/* Head */}
      <rect x="56" y="22" width="20" height="14" fill="#22c55e" />
      <rect x="60" y="20" width="12" height="4" fill="#22c55e" />
      <rect x="74" y="24" width="4" height="8" fill="#16a34a" />

      {/* Mouth */}
      {isHappy ? (
        <>
          <rect x="62" y="30" width="2" height="2" fill="#064e3b" />
          <rect x="68" y="30" width="2" height="2" fill="#064e3b" />
          <rect x="64" y="32" width="6" height="2" fill="#064e3b" />
        </>
      ) : (
        <rect x="63" y="31" width="8" height="2" fill="#064e3b" />
      )}

      {/* Eye */}
      {isSleeping ? (
        <>
          <rect x="62" y="25" width="8" height="2" fill="#064e3b" />
          <rect x="63" y="27" width="6" height="1" fill="#064e3b" />
        </>
      ) : isHappy ? (
        <>
          <rect x="62" y="24" width="3" height="3" fill="#064e3b" />
          <rect x="69" y="24" width="3" height="3" fill="#064e3b" />
          <rect x="63" y="23" width="2" height="1" fill="#ffffff" />
          <rect x="70" y="23" width="2" height="1" fill="#ffffff" />
        </>
      ) : (
        <>
          <rect x="62" y="24" width="4" height="4" fill="#064e3b" />
          <rect x="63" y="24" width="2" height="2" fill="#166534" />
          <rect x="63" y="24" width="1" height="1" fill="#ffffff" />
        </>
      )}

      {/* Front legs */}
      <rect x="18" y="40" width="8" height="12" fill="#16a34a" />
      <rect x="42" y="40" width="8" height="12" fill="#16a34a" />
      {isWalking && (
        <>
          <rect x="18" y="46" width="8" height="6" fill="#22c55e" className="animate-bounce" />
          <rect x="42" y="46" width="8" height="6" fill="#22c55e" className="animate-pulse" />
        </>
      )}
    </svg>
  );
}
