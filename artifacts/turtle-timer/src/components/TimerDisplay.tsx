import React, { useMemo } from 'react';
import { Phase } from '@/hooks/useTimer';

interface TimerDisplayProps {
  secondsLeft: number;
  phase: Phase;
}

const MESSAGES = [
  'YOU ARE A CHAMPION!',
  'WELL DONE!',
  'GREAT JOB!',
  'YOU DID IT!',
  'AMAZING WORK!',
  'YOU ROCK!',
  'KEEP GOING!',
];

const PHASE_CONFIG: Record<Phase, { label: string; bg: string; color: string }> = {
  idle:     { label: '-- READY --',       bg: '#d1fae5', color: '#065f46' },
  study:    { label: '▶ STUDY TIME',      bg: '#6ee7b7', color: '#064e3b' },
  break:    { label: '☕ BREAK TIME',     bg: '#fde68a', color: '#78350f' },
  complete: { label: '★ COMPLETE!',       bg: '#fca5a5', color: '#7f1d1d' },
};

export function TimerDisplay({ secondsLeft, phase }: TimerDisplayProps) {
  const mm = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const ss = (secondsLeft % 60).toString().padStart(2, '0');

  const cfg = PHASE_CONFIG[phase];
  const msg = useMemo(
    () => MESSAGES[Math.floor(Math.random() * MESSAGES.length)],
    [phase]
  );

  return (
    <div className="flex flex-col items-center gap-3 py-4 px-4">
      {/* Phase pill */}
      <div
        className="px-5 py-1 font-display text-[8px] md:text-[9px] tracking-widest border-2 border-current"
        style={{ background: cfg.bg, color: cfg.color, boxShadow: '2px 2px 0 rgba(0,0,0,0.12)' }}
        data-testid="status-phase"
      >
        {cfg.label}
      </div>

      {/* Timer screen — soft LCD */}
      <div
        className="border-4"
        style={{
          background: '#064e3b',
          borderColor: '#022c22',
          padding: 6,
          boxShadow: '0 4px 0 #011a14, 4px 0 0 #011a14, 4px 4px 0 #011a14',
        }}
      >
        {/* Bezel */}
        <div style={{ background: '#065f46', padding: 4, border: '3px solid #022c22' }}>
          {/* Screen */}
          <div
            style={{
              background: '#d1fae5',
              padding: '10px 24px',
              border: '2px solid #6ee7b7',
              minWidth: 'min(260px, 68vw)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span
              className="font-display tabular-nums"
              style={{
                fontSize: 'clamp(32px, 10vw, 52px)',
                color: '#064e3b',
                letterSpacing: '0.12em',
                lineHeight: 1,
                textShadow: '1px 1px 0 #6ee7b7',
              }}
              data-testid="text-timer"
            >
              {mm}:{ss}
            </span>
          </div>
        </div>
      </div>

      {/* Complete message */}
      {phase === 'complete' && (
        <div
          className="font-display text-[9px] md:text-[10px] tracking-widest border-4 border-rose-300 text-rose-700 px-6 py-3 animate-bounce text-center"
          style={{ background: '#fff1f2', boxShadow: '3px 3px 0 #fca5a5' }}
          data-testid="text-motivational"
        >
          ★ {msg} ★
        </div>
      )}
    </div>
  );
}
