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
  'KEEP IT UP!',
  'YOU DID IT!',
  'AMAZING WORK!',
  'STAY FOCUSED!',
  'YOU ROCK!',
];

export function TimerDisplay({ secondsLeft, phase }: TimerDisplayProps) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const motivationalMessage = useMemo(() => {
    return MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
  }, [phase]);

  const phaseColors: Record<Phase, string> = {
    idle: 'bg-muted text-muted-foreground border-muted-foreground',
    study: 'bg-primary text-primary-foreground border-green-800',
    break: 'bg-accent text-accent-foreground border-amber-700',
    complete: 'bg-yellow-400 text-yellow-900 border-yellow-700',
  };

  const phaseLabels: Record<Phase, string> = {
    idle: 'READY TO START',
    study: 'STUDY TIME',
    break: 'BREAK TIME',
    complete: 'CYCLE COMPLETE!',
  };

  return (
    <div className="flex flex-col items-center justify-center py-10 gap-4">
      <div className="relative">
        <div
          className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 font-display text-[9px] tracking-wider border-2 shadow-[3px_3px_0_rgba(0,0,0,0.25)] whitespace-nowrap z-10 ${phaseColors[phase]}`}
          data-testid="status-phase"
        >
          {phaseLabels[phase]}
        </div>

        <div className="bg-card border-4 border-foreground p-8 pb-6 shadow-[6px_6px_0_hsl(var(--foreground))] min-w-[300px] flex justify-center items-center">
          <span
            className="font-display text-5xl tracking-widest text-foreground tabular-nums"
            data-testid="text-timer"
          >
            {timeString}
          </span>
        </div>
      </div>

      {phase === 'complete' && (
        <div className="mt-4 px-6 py-3 bg-yellow-400 border-4 border-yellow-700 shadow-[4px_4px_0_#92400e] font-display text-[11px] text-yellow-900 tracking-widest text-center animate-bounce"
          data-testid="text-motivational"
        >
          {motivationalMessage}
        </div>
      )}
    </div>
  );
}
