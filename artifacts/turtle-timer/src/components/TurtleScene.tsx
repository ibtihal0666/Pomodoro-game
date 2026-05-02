import React from 'react';
import { Phase } from '@/hooks/useTimer';
import { motion } from 'framer-motion';

interface TurtleSceneProps {
  phase: Phase;
  progress: number; // 0 to 1
  isRunning: boolean;
}

export function TurtleScene({ phase, progress, isRunning }: TurtleSceneProps) {
  // Start on right (100%), end on left (0%)
  const startX = 85; 
  const endX = 15;
  const currentX = startX - (progress * (startX - endX));

  const isSleeping = phase === 'break' || phase === 'idle';
  const isWalking = phase === 'study' && isRunning;
  const isHappy = phase === 'complete';

  return (
    <div className="relative w-full h-[300px] overflow-hidden bg-gradient-to-b from-sky-300 to-sky-100 dark:from-sky-900 dark:to-sky-800 rounded-t-xl border-b-4 border-primary">
      {/* Sun */}
      <div className="absolute top-8 right-16 w-16 h-16 bg-amber-400 rounded-full pixelated shadow-[0_0_20px_rgba(251,191,36,0.8)] opacity-90" />

      {/* Clouds */}
      <div className="absolute top-10 left-[10%] animate-cloud-slow opacity-80">
        <svg width="120" height="60" viewBox="0 0 120 60" className="pixelated drop-shadow-md">
          <rect x="20" y="20" width="80" height="40" fill="white" rx="10" />
          <rect x="40" y="0" width="40" height="40" fill="white" rx="10" />
          <rect x="0" y="30" width="30" height="30" fill="white" rx="10" />
        </svg>
      </div>
      <div className="absolute top-24 left-[50%] animate-cloud opacity-60">
        <svg width="90" height="45" viewBox="0 0 120 60" className="pixelated drop-shadow-md">
          <rect x="20" y="20" width="80" height="40" fill="white" rx="10" />
          <rect x="40" y="0" width="40" height="40" fill="white" rx="10" />
        </svg>
      </div>
      <div className="absolute top-6 left-[80%] animate-cloud-fast opacity-90">
        <svg width="150" height="75" viewBox="0 0 120 60" className="pixelated drop-shadow-md">
          <rect x="20" y="20" width="80" height="40" fill="white" rx="10" />
          <rect x="30" y="10" width="60" height="40" fill="white" rx="10" />
          <rect x="70" y="30" width="50" height="30" fill="white" rx="10" />
        </svg>
      </div>

      {/* Background Trees */}
      <div className="absolute bottom-12 left-10">
        <Tree />
      </div>
      <div className="absolute bottom-12 left-[30%] scale-75 opacity-80">
        <Tree />
      </div>
      <div className="absolute bottom-12 left-[60%]">
        <Tree />
      </div>
      <div className="absolute bottom-12 left-[85%] scale-90">
        <Tree />
      </div>

      {/* Ground Grass Level */}
      <div className="absolute bottom-0 w-full h-12 bg-primary">
         {/* Tiny flowers */}
         <div className="absolute bottom-2 left-12 w-2 h-2 bg-pink-400" />
         <div className="absolute bottom-4 left-40 w-2 h-2 bg-yellow-400" />
         <div className="absolute bottom-3 right-32 w-2 h-2 bg-purple-400" />
         <div className="absolute bottom-5 right-10 w-2 h-2 bg-pink-400" />
      </div>

      {/* Flags */}
      <div className="absolute bottom-12 right-[10%]">
        <Flag type="start" />
      </div>
      <div className="absolute bottom-12 left-[10%]">
        <Flag type="finish" />
      </div>

      {/* Turtle */}
      <motion.div 
        className="absolute bottom-10"
        initial={{ left: `${startX}%` }}
        animate={{ left: `${currentX}%` }}
        transition={{ ease: "linear", duration: 1 }}
      >
        <div className={`relative ${isWalking ? 'animate-walk' : ''} ${isHappy ? 'animate-bounce' : ''}`}>
          <TurtleSvg isSleeping={isSleeping} isHappy={isHappy} isWalking={isWalking} />
          
          {/* Zzz bubbles */}
          {isSleeping && !isHappy && (
            <motion.div 
              className="absolute -top-8 -right-4 font-display text-sm text-sky-800 font-bold tracking-widest drop-shadow-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0, 1, 0], y: -20 }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
            >
              Zz
            </motion.div>
          )}

          {/* Confetti */}
          {isHappy && (
            <motion.div className="absolute -top-12 -left-8 w-32 h-32 pointer-events-none">
              <div className="absolute top-4 left-4 w-2 h-2 bg-pink-500 animate-ping" style={{animationDelay: '0.1s'}} />
              <div className="absolute top-0 left-16 w-2 h-2 bg-yellow-500 animate-ping" style={{animationDelay: '0.3s'}} />
              <div className="absolute top-8 left-24 w-2 h-2 bg-blue-500 animate-ping" style={{animationDelay: '0.2s'}} />
              <div className="absolute top-12 left-2 w-2 h-2 bg-green-500 animate-ping" style={{animationDelay: '0.4s'}} />
            </motion.div>
          )}
        </div>
      </motion.div>

    </div>
  );
}

function Tree() {
  return (
    <svg width="40" height="60" viewBox="0 0 40 60" className="pixelated drop-shadow-lg">
      <rect x="16" y="40" width="8" height="20" fill="#78350f" />
      <rect x="8" y="20" width="24" height="20" fill="#166534" />
      <rect x="4" y="28" width="32" height="12" fill="#166534" />
      <rect x="12" y="8" width="16" height="12" fill="#15803d" />
      <rect x="16" y="0" width="8" height="8" fill="#16a34a" />
    </svg>
  );
}

function Flag({ type }: { type: 'start' | 'finish' }) {
  return (
    <svg width="30" height="80" viewBox="0 0 30 80" className="pixelated">
      <rect x="14" y="0" width="4" height="80" fill="#9ca3af" />
      {type === 'start' ? (
        <>
          <rect x="0" y="0" width="14" height="20" fill="white" />
          <rect x="0" y="0" width="7" height="10" fill="black" />
          <rect x="7" y="10" width="7" height="10" fill="black" />
        </>
      ) : (
        <>
          <rect x="18" y="0" width="12" height="20" fill="#eab308" />
          <path d="M24 4 L22 8 L19 8 L21 11 L20 15 L24 13 L28 15 L27 11 L29 8 L26 8 Z" fill="white" />
        </>
      )}
    </svg>
  );
}

function TurtleSvg({ isSleeping, isHappy, isWalking }: { isSleeping: boolean, isHappy: boolean, isWalking: boolean }) {
  return (
    <svg width="72" height="48" viewBox="0 0 72 48" className="pixelated drop-shadow-xl" style={{ transform: 'scaleX(-1)' }}>
      {/* Legs (Back) */}
      <rect x="16" y="36" width="8" height="12" fill="#22c55e" className={isWalking ? "animate-pulse" : ""} />
      <rect x="40" y="36" width="8" height="12" fill="#22c55e" className={isWalking ? "animate-bounce" : ""} />
      
      {/* Tail */}
      <polygon points="12,32 4,36 12,28" fill="#22c55e" />

      {/* Shell Base */}
      <path d="M 12 24 C 12 8, 52 8, 52 24 L 52 36 L 12 36 Z" fill="#15803d" />
      
      {/* Shell Pattern */}
      <path d="M 24 16 L 32 12 L 40 16 L 40 24 L 32 28 L 24 24 Z" fill="#166534" />
      <path d="M 16 26 L 24 22 L 24 30 L 16 34 Z" fill="#166534" />
      <path d="M 40 22 L 48 26 L 48 34 L 40 30 Z" fill="#166534" />
      
      {/* Head */}
      <rect x="50" y="24" width="18" height="12" rx="4" fill="#22c55e" />
      
      {/* Eye */}
      {isSleeping ? (
        <rect x="60" y="28" width="6" height="2" fill="#064e3b" />
      ) : isHappy ? (
        <path d="M 58 28 Q 62 24 66 28" stroke="#064e3b" strokeWidth="2" fill="none" />
      ) : (
        <rect x="62" y="26" width="4" height="4" fill="#064e3b" />
      )}

      {/* Legs (Front) */}
      <rect x="20" y="38" width="8" height="10" fill="#16a34a" className={isWalking ? "animate-bounce" : ""} />
      <rect x="44" y="38" width="8" height="10" fill="#16a34a" className={isWalking ? "animate-pulse" : ""} />
    </svg>
  );
}
