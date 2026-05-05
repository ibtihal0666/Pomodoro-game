import React from 'react';
import { useTimer } from '@/hooks/useTimer';
import { TurtleScene } from '@/components/TurtleScene';
import { TimerDisplay } from '@/components/TimerDisplay';
import { TimerControls } from '@/components/TimerControls';

function PixelLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="font-display tracking-wider transition-all border-2 px-3 py-2"
      style={{
        fontSize: 'clamp(6px, 1.4vw, 8px)',
        color: '#065f46',
        borderColor: '#6ee7b7',
        background: '#f0fdf4',
        boxShadow: '2px 2px 0 #6ee7b7',
        textDecoration: 'none',
      }}
    >
      {children}
    </a>
  );
}

export default function Home() {
  const {
    phase, secondsLeft, isRunning,
    start, pause, reset, totalProgress,
    studyDuration, breakDuration, setDurations,
    sessionsCompleted, candyCount,
  } = useTimer();

  return (
    <div
      className="w-full flex flex-col"
      style={{
        minHeight: '100dvh',
        background: '#f0fdf9',
        /* subtle dot grid */
        backgroundImage: 'radial-gradient(circle, #a7f3d0 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* Title */}
      <header className="flex-none text-center pt-5 pb-2 px-4">
        <h1
          className="font-display tracking-widest"
          style={{
            fontSize: 'clamp(14px, 4.5vw, 26px)',
            color: '#065f46',
            textShadow: '3px 3px 0 #a7f3d0, 1px 1px 0 #6ee7b7',
            lineHeight: 1.3,
          }}
        >
          SHELL QUEST
        </h1>
      </header>

      {/* Main card */}
      <main className="flex-1 flex flex-col mx-auto w-full px-3" style={{ maxWidth: 680 }}>
        <div
          className="flex flex-col overflow-hidden border-4 w-full"
          style={{
            background: 'white',
            borderColor: '#6ee7b7',
            boxShadow: '6px 6px 0 #6ee7b7',
            flex: '1 1 auto',
          }}
        >
          {/* Scene */}
          <div className="flex-none border-b-4" style={{ borderColor: '#6ee7b7' }}>
            <TurtleScene phase={phase} progress={totalProgress} isRunning={isRunning} />
          </div>

          {/* Progress bar */}
          <div className="flex-none h-3 w-full" style={{ background: '#d1fae5', borderBottom: '2px solid #6ee7b7' }}>
            <div
              className="h-full transition-all duration-1000"
              style={{
                width: `${totalProgress * 100}%`,
                background: phase === 'study' ? '#10b981' : phase === 'break' ? '#f59e0b' : '#34d399',
              }}
            />
          </div>

          {/* Timer */}
          <div className="flex-none flex justify-center border-b-2" style={{ borderColor: '#d1fae5' }}>
            <TimerDisplay secondsLeft={secondsLeft} phase={phase} />
          </div>

          {/* Controls — scrollable on very small screens */}
          <div
            className="flex-1 flex flex-col items-center justify-start px-4 pb-5 pt-4 overflow-y-auto"
            style={{ minHeight: 0 }}
          >
            <TimerControls
              phase={phase} isRunning={isRunning}
              onStart={start} onPause={pause} onReset={reset}
              studyDuration={studyDuration} breakDuration={breakDuration}
              onDurationsChange={setDurations}
              sessionsCompleted={sessionsCompleted} candyCount={candyCount}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex-none py-4 px-4">
        <div
          className="mx-auto flex flex-col items-center gap-3 border-2 p-3"
          style={{ maxWidth: 680, background: 'white', borderColor: '#6ee7b7', boxShadow: '3px 3px 0 #6ee7b7' }}
        >
          <p className="font-display tracking-widest text-center" style={{ fontSize: 'clamp(6px, 1.5vw, 8px)', color: '#6ee7b7' }}>
            © 2025 IBTIHAL NOUI
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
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
