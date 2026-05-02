import React from 'react';
import { Button } from '@/components/ui/button';
import { Phase } from '@/hooks/useTimer';
import { Play, Pause, Square, Settings } from 'lucide-react';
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
  sessionsCompleted
}: TimerControlsProps) {

  return (
    <div className="flex flex-col items-center space-y-8 w-full max-w-md mx-auto">
      
      {/* Main Action Buttons */}
      <div className="flex items-center space-x-6">
        {isRunning ? (
          <Button 
            size="lg" 
            onClick={onPause}
            className="h-16 px-8 rounded-xl font-display text-sm bg-accent hover:bg-accent/90 text-accent-foreground border-b-4 border-amber-600 active:border-b-0 active:translate-y-1 transition-all"
            data-testid="button-pause"
          >
            <Pause className="mr-2 h-6 w-6" /> PAUSE
          </Button>
        ) : (
          <Button 
            size="lg" 
            onClick={onStart}
            className="h-16 px-8 rounded-xl font-display text-sm bg-primary hover:bg-primary/90 text-primary-foreground border-b-4 border-green-800 active:border-b-0 active:translate-y-1 transition-all"
            data-testid="button-start"
          >
            <Play className="mr-2 h-6 w-6" /> {phase === 'idle' || phase === 'complete' ? 'START' : 'RESUME'}
          </Button>
        )}

        <Button 
          size="lg" 
          variant="outline" 
          onClick={onReset}
          className="h-16 w-16 p-0 rounded-xl border-2 border-b-4 active:border-b-2 active:translate-y-1 transition-all"
          data-testid="button-reset"
          title="Reset Timer"
        >
          <Square className="h-6 w-6 text-muted-foreground" />
        </Button>
      </div>

      {/* Footer info: Settings & Sessions */}
      <div className="flex justify-between w-full items-center px-4 pt-4 border-t-2 border-dashed border-border/50">
        
        {/* Settings */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="font-display text-[10px] text-muted-foreground hover:text-foreground">
              <Settings className="h-4 w-4 mr-2" /> SETTINGS
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 font-sans" align="start">
            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="font-display text-xs font-bold leading-none">Timer Settings</h4>
                <p className="text-sm text-muted-foreground">Adjust your study and break durations.</p>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-display text-[10px]">Study (min)</Label>
                    <span className="text-sm font-medium tabular-nums">{studyDuration}</span>
                  </div>
                  <Slider 
                    value={[studyDuration]} 
                    min={5} max={60} step={5}
                    onValueChange={([val]) => onDurationsChange(val, breakDuration)}
                  />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-display text-[10px]">Break (min)</Label>
                    <span className="text-sm font-medium tabular-nums">{breakDuration}</span>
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

        {/* Sessions Counter */}
        <div className="flex items-center space-x-2" title={`${sessionsCompleted} cycles completed`}>
          <span className="font-display text-[10px] text-muted-foreground">CYCLES:</span>
          <div className="flex space-x-1">
            {sessionsCompleted === 0 && <span className="text-sm opacity-50">0</span>}
            {Array.from({ length: Math.min(sessionsCompleted, 5) }).map((_, i) => (
              <span key={i} className="text-xl">🐢</span>
            ))}
            {sessionsCompleted > 5 && <span className="text-xs font-bold pl-1">+{sessionsCompleted - 5}</span>}
          </div>
        </div>

      </div>

    </div>
  );
}
