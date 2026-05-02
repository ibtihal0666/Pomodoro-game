import React from 'react';
import { Phase } from '@/hooks/useTimer';

interface TimerDisplayProps {
  secondsLeft: number;
  phase: Phase;
}

export function TimerDisplay({ secondsLeft, phase }: TimerDisplayProps) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const phaseColors = {
    idle: 'bg-muted text-muted-foreground',
    study: 'bg-primary text-primary-foreground',
    break: 'bg-accent text-accent-foreground',
    complete: 'bg-yellow-400 text-yellow-900',
  };

  const phaseLabels = {
    idle: 'READY TO START',
    study: 'STUDY TIME',
    break: 'BREAK TIME',
    complete: 'CYCLE COMPLETE!',
  };

  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative">
        {/* Retro badge */}
        <div 
          className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-sm font-display text-[10px] tracking-wider border-2 border-current shadow-[2px_2px_0_rgba(0,0,0,0.1)] whitespace-nowrap z-10 ${phaseColors[phase]}`}
          data-testid="status-phase"
        >
          {phaseLabels[phase]}
        </div>

        {/* Timer Box */}
        <div className="bg-card border-4 border-card-border rounded-xl p-8 pb-6 shadow-[0_8px_0_hsl(var(--card-border))] min-w-[300px] flex justify-center items-center">
          <span 
            className="font-display text-5xl tracking-widest text-foreground drop-shadow-sm tabular-nums"
            data-testid="text-timer"
          >
            {timeString}
          </span>
        </div>
      </div>
    </div>
  );
}
