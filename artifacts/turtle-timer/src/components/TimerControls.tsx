import React from 'react';
import { Button } from '@/components/ui/button';
import { Phase } from '@/hooks/useTimer';
import { Settings } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

interface TimerControlsProps {
  phase: Phase;
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  studyDuration: number;
  breakDuration: number;
  onDurationsChange: (study: number, breakDur: number) => void;
  sessionsCompleted: number;
  candyCount: number;
}

function PixelCandy() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" style={{ imageRendering: 'pixelated', display: 'inline-block' }}>
      <rect x="0" y="4" width="4" height="6" fill="#f472b6" />
      <rect x="1" y="3" width="2" height="8" fill="#f9a8d4" />
      <rect x="4" y="1" width="10" height="12" fill="#ec4899" />
      <rect x="5" y="2" width="8" height="4" fill="#f9a8d4" />
      <rect x="14" y="4" width="4" height="6" fill="#f472b6" />
      <rect x="15" y="3" width="2" height="8" fill="#f9a8d4" />
      <rect x="6" y="3" width="3" height="2" fill="#fce7f3" />
    </svg>
  );
}

export function TimerControls({
  phase,
  isRunning,
  onStart,
  onPause,
  onReset,
  studyDuration,
  breakDuration,
  onDurationsChange,
  sessionsCompleted,
  candyCount
}: TimerControlsProps) {

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md mx-auto">

      {/* Main Buttons */}
      <div className="flex items-center gap-5">
        {isRunning ? (
          <button
            onClick={onPause}
            className="h-14 px-10 font-display text-[11px] tracking-widest bg-accent text-accent-foreground border-4 border-amber-700 shadow-[4px_4px_0_#92400e] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer"
            data-testid="button-pause"
          >
            PAUSE
          </button>
        ) : (
          <button
            onClick={onStart}
            className="h-14 px-10 font-display text-[11px] tracking-widest bg-primary text-primary-foreground border-4 border-green-800 shadow-[4px_4px_0_#14532d] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer"
            data-testid="button-start"
          >
            {phase === 'idle' || phase === 'complete' ? 'START' : 'RESUME'}
          </button>
        )}

        <button
          onClick={onReset}
          className="h-14 px-8 font-display text-[11px] tracking-widest bg-card text-foreground border-4 border-foreground shadow-[4px_4px_0_hsl(var(--foreground))] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all cursor-pointer"
          data-testid="button-reset"
        >
          RESET
        </button>
      </div>

      {/* Candy Reward Row */}
      <div className="w-full border-4 border-dashed border-border/60 p-3 flex items-center justify-center gap-3">
        <span className="font-display text-[9px] text-muted-foreground tracking-wider">CANDY:</span>
        <div className="flex flex-wrap gap-2 items-center justify-center" data-testid="candy-count">
          {candyCount === 0 && (
            <span className="font-display text-[9px] text-muted-foreground opacity-50">none yet</span>
          )}
          {Array.from({ length: Math.min(candyCount, 10) }).map((_, i) => (
            <PixelCandy key={i} />
          ))}
          {candyCount > 10 && (
            <span className="font-display text-[9px] font-bold text-accent pl-1">+{candyCount - 10}</span>
          )}
        </div>
      </div>

      {/* Footer: Settings & Cycles */}
      <div className="flex justify-between w-full items-center px-2 pt-2 border-t-4 border-dashed border-border/50">

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="font-display text-[9px] text-muted-foreground hover:text-foreground tracking-wider">
              <Settings className="h-4 w-4 mr-2" /> SETTINGS
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 font-sans border-4 border-foreground shadow-[4px_4px_0_hsl(var(--foreground))]" align="start">
            <div className="space-y-6">
              <h4 className="font-display text-[10px] font-bold leading-none">TIMER SETTINGS</h4>

              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-display text-[9px]">STUDY (MIN)</Label>
                    <span className="font-display text-[10px] tabular-nums">{studyDuration}</span>
                  </div>
                  <Slider
                    value={[studyDuration]}
                    min={5} max={60} step={5}
                    onValueChange={([val]) => onDurationsChange(val, breakDuration)}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-display text-[9px]">BREAK (MIN)</Label>
                    <span className="font-display text-[10px] tabular-nums">{breakDuration}</span>
                  </div>
                  <Slider
                    value={[breakDuration]}
                    min={1} max={30} step={1}
                    onValueChange={([val]) => onDurationsChange(studyDuration, val)}
                  />
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-2" title={`${sessionsCompleted} cycles completed`}>
          <span className="font-display text-[9px] text-muted-foreground tracking-wider">CYCLES:</span>
          <span className="font-display text-[10px] text-foreground" data-testid="text-cycles">
            {sessionsCompleted}
          </span>
        </div>

      </div>
    </div>
  );
}
