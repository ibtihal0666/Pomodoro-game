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
    sessionsCompleted,
    candyCount
  } = useTimer();

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col items-center py-8 md:py-12 px-4">

      {/* Title */}
      <div className="mb-6 text-center">
        <h1 className="font-display text-lg md:text-2xl text-primary drop-shadow-sm tracking-widest" style={{ textShadow: '3px 3px 0 #14532d' }}>
          SHELL QUEST
        </h1>
      </div>

      {/* Main Card — pixel art style: no rounded corners, chunky border */}
      <div className="w-full max-w-3xl bg-card border-4 border-foreground shadow-[8px_8px_0_hsl(var(--foreground))] overflow-hidden flex flex-col">

        <TurtleScene phase={phase} progress={totalProgress} isRunning={isRunning} />

        <div className="px-6 relative z-20 -mt-4">
          <TimerDisplay secondsLeft={secondsLeft} phase={phase} />
        </div>

        <div className="p-8 pt-2 bg-card border-t-4 border-foreground">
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
            candyCount={candyCount}
          />
        </div>
      </div>

      {/* Copyright Footer */}
      <footer className="mt-10 text-center border-t-4 border-dashed border-border/50 pt-6 pb-2 w-full max-w-3xl">
        <p className="font-display text-[8px] text-muted-foreground tracking-widest mb-2">
          © 2025 IBTIHAL NOUI
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-1">
          <a
            href="mailto:ibtihalnoui06@gmail.com"
            className="font-sans text-[11px] text-muted-foreground hover:text-primary underline underline-offset-2 transition-colors"
            data-testid="link-email"
          >
            ibtihalnoui06@gmail.com
          </a>
          <span className="hidden sm:inline text-muted-foreground/50 font-display text-[8px]">·</span>
          <a
            href="https://github.com/ibtihal0666"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] text-muted-foreground hover:text-primary underline underline-offset-2 transition-colors"
            data-testid="link-github"
          >
            github.com/ibtihal0666
          </a>
        </div>
      </footer>

    </div>
  );
}
