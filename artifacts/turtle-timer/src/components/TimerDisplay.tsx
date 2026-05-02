import React, { useMemo } from 'react';
import { Phase } from '@/hooks/useTimer';

interface TimerDisplayProps {
  secondsLeft: number;
  phase: Phase;
}

const MOTIVATIONAL_MESSAGES = [
  'YOU ARE A CHAMPION!',
  'WELL DONE!',
  'GREAT JOB!',
  'YOU DID IT!',
  'AMAZING WORK!',
  'YOU ROCK!',
  'KEEP GOING!',
  'UNSTOPPABLE!',
];

const PHASE_CONFIG: Record<Phase, { label: string; bg: string; border: string; text: string; shadow: string }> = {
  idle:     { label: '-- READY --',      bg: '#e2e8f0', border: '#64748b', text: '#1e293b', shadow: '#334155' },
  study:    { label: '>> STUDY TIME <<', bg: '#15803d', border: '#052e16', text: '#f0fdf4', shadow: '#052e16' },
  break:    { label: '~~ BREAK TIME ~~', bg: '#d97706', border: '#78350f', text: '#fefce8', shadow: '#78350f' },
  complete: { label: '** COMPLETE! **',  bg: '#ca8a04', border: '#78350f', text: '#fefce8', shadow: '#78350f' },
};

export function TimerDisplay({ secondsLeft, phase }: TimerDisplayProps) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const cfg = PHASE_CONFIG[phase];

  const motivationalMessage = useMemo(
    () => MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)],
    [phase]
  );

  return (
    <div className="flex flex-col items-center justify-center py-8 gap-5">
      {/* Phase banner — pixel game HUD style */}
      <div
        className="px-6 py-2 font-display text-[9px] tracking-widest border-4"
        style={{
          background: cfg.bg,
          borderColor: cfg.border,
          color: cfg.text,
          boxShadow: `4px 4px 0 ${cfg.shadow}`,
        }}
        data-testid="status-phase"
      >
        {cfg.label}
      </div>

      {/* Timer screen — Game Boy LCD panel look */}
      <div
        className="relative border-4 border-foreground"
        style={{ boxShadow: '6px 6px 0 hsl(var(--foreground))' }}
      >
        {/* Screen border outer frame */}
        <div className="border-8 border-foreground/10 bg-[#c8d8a8]">
          {/* Inner dark bezel */}
          <div className="border-4 border-[#4a5a2a]/60 bg-[#8bac0f]">
            {/* LCD screen area */}
            <div className="px-10 py-6 bg-[#9bbc0f]">
              <span
                className="font-display text-[42px] tracking-[0.15em] tabular-nums"
                style={{ color: '#0f380f', textShadow: '2px 2px 0 #306230' }}
                data-testid="text-timer"
              >
                {timeString}
              </span>
            </div>
          </div>
        </div>

        {/* Corner screws */}
        {['top-1 left-1','top-1 right-1','bottom-1 left-1','bottom-1 right-1'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-3 h-3 bg-foreground/20 border-2 border-foreground/30`} />
        ))}
      </div>

      {/* Motivational message on complete */}
      {phase === 'complete' && (
        <div
          className="mt-2 px-8 py-3 font-display text-[10px] tracking-widest border-4 border-yellow-800 text-yellow-900 animate-bounce"
          style={{ background: '#fde047', boxShadow: '4px 4px 0 #78350f' }}
          data-testid="text-motivational"
        >
          ★ {motivationalMessage} ★
        </div>
      )}
    </div>
  );
}
