import React from 'react';
import { useTimer } from '@/hooks/useTimer';
import { TurtleScene } from '@/components/TurtleScene';
import { TimerDisplay } from '@/components/TimerDisplay';
import { TimerControls } from '@/components/TimerControls';

export default function Home() {
  const {
    phase,
    secondsLeft,
    isRunning,
    start,
    pause,
    reset,
    totalProgress,
    studyDuration,
    breakDuration,
    setDurations,
    sessionsCompleted
  } = useTimer();

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col items-center py-8 md:py-16 px-4">
      <div className="w-full max-w-4xl bg-card rounded-2xl shadow-xl border-4 border-card-border overflow-hidden flex flex-col">
        
        {/* Top Area: Landscape */}
        <TurtleScene phase={phase} progress={totalProgress} isRunning={isRunning} />

        {/* Middle Area: Timer Display */}
        <div className="px-6 relative z-20 -mt-6">
          <TimerDisplay secondsLeft={secondsLeft} phase={phase} />
        </div>

        {/* Bottom Area: Controls */}
        <div className="p-8 pt-4 bg-card">
          <TimerControls 
            phase={phase}
            isRunning={isRunning}
            onStart={start}
            onPause={pause}
            onReset={reset}
            studyDuration={studyDuration}
            breakDuration={breakDuration}
            onDurationsChange={setDurations}
            sessionsCompleted={sessionsCompleted}
          />
        </div>
      </div>
      
      <div className="mt-8 text-center opacity-60 hover:opacity-100 transition-opacity">
        <h1 className="font-display text-xl text-primary drop-shadow-sm tracking-widest">SHELL QUEST</h1>
        <p className="mt-2 font-sans text-sm text-muted-foreground">A cozy pomodoro adventure</p>
      </div>
    </div>
  );
}
