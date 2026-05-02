import React from 'react';
import { useTimer } from '@/hooks/useTimer';
import { TurtleScene } from '@/components/TurtleScene';
import { TimerDisplay } from '@/components/TimerDisplay';
import { TimerControls } from '@/components/TimerControls';

/* Pixel-art link component */
function PixelLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="font-display text-[8px] tracking-wider px-3 py-2 border-2 border-foreground/60 transition-all hover:border-primary hover:text-primary active:translate-x-[2px] active:translate-y-[2px]"
      style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.3)' }}
    >
      {children}
    </a>
  );
}

export default function Home() {
  const {
    phase, secondsLeft, isRunning,
    start, pause, reset,
    totalProgress, studyDuration, breakDuration,
    setDurations, sessionsCompleted, candyCount
  } = useTimer();

  return (
    <div
      className="min-h-[100dvh] w-full flex flex-col items-center py-8 md:py-12 px-4"
      style={{
        background: 'hsl(var(--background))',
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(0,0,0,0.04) 31px, rgba(0,0,0,0.04) 32px), repeating-linear-gradient(90deg, transparent, transparent 31px, rgba(0,0,0,0.04) 31px, rgba(0,0,0,0.04) 32px)',
      }}
    >
      {/* ── Title ── */}
      <div className="mb-6 text-center select-none">
        <h1
          className="font-display text-xl md:text-3xl text-primary tracking-widest"
          style={{ textShadow: '4px 4px 0 #052e16, 2px 2px 0 #14532d' }}
        >
          SHELL QUEST
        </h1>
      </div>

      {/* ── Main Card ── */}
      <div
        className="w-full max-w-3xl flex flex-col overflow-hidden border-4 border-foreground"
        style={{ background: 'hsl(var(--card))', boxShadow: '10px 10px 0 hsl(var(--foreground))' }}
      >
        {/* Scene */}
        <TurtleScene phase={phase} progress={totalProgress} isRunning={isRunning} />

        {/* Timer display */}
        <div className="px-6 pt-2">
          <TimerDisplay secondsLeft={secondsLeft} phase={phase} />
        </div>

        {/* Divider */}
        <div className="mx-6 border-t-4 border-dashed border-foreground/30" />

        {/* Controls */}
        <div className="p-8">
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

      {/* ── Footer ── */}
      <footer className="mt-10 w-full max-w-3xl">
        <div
          className="border-4 border-foreground p-5 flex flex-col items-center gap-4"
          style={{ background: 'hsl(var(--card))', boxShadow: '6px 6px 0 hsl(var(--foreground))' }}
        >
          {/* Copyright */}
          <div className="font-display text-[8px] tracking-widest text-muted-foreground text-center">
            © 2025 IBTIHAL NOUI
          </div>

          {/* Pixel divider */}
          <div className="w-full border-t-4 border-dashed border-foreground/20" />

          {/* Links row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PixelLink href="mailto:ibtihalnoui06@gmail.com" data-testid="link-email">
              ✉ ibtihalnoui06@gmail.com
            </PixelLink>
            <PixelLink href="https://github.com/ibtihal0666" external data-testid="link-github">
              ⬡ github.com/ibtihal0666
            </PixelLink>
          </div>
        </div>
      </footer>
    </div>
  );
}
