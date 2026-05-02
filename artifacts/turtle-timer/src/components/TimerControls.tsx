import React, { useState } from 'react';
import { Phase } from '@/hooks/useTimer';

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

/* ── Pixel candy SVG ── */
function PixelCandy() {
  return (
    <svg width="20" height="16" viewBox="0 0 20 16" style={{ imageRendering: 'pixelated', display: 'inline-block', verticalAlign: 'middle' }}>
      {/* left twist */}
      <rect x="0"  y="4"  width="4"  height="8"  fill="#be185d" />
      <rect x="1"  y="2"  width="2"  height="12" fill="#ec4899" />
      {/* body */}
      <rect x="4"  y="0"  width="12" height="16" fill="#be185d" />
      <rect x="5"  y="1"  width="10" height="6"  fill="#f9a8d4" />
      <rect x="5"  y="7"  width="10" height="8"  fill="#ec4899" />
      {/* right twist */}
      <rect x="16" y="4"  width="4"  height="8"  fill="#be185d" />
      <rect x="17" y="2"  width="2"  height="12" fill="#ec4899" />
      {/* highlight */}
      <rect x="6"  y="2"  width="4"  height="3"  fill="#fce7f3" />
      {/* outline edges */}
      <rect x="4"  y="0"  width="12" height="2"  fill="#9d174d" />
      <rect x="4"  y="14" width="12" height="2"  fill="#9d174d" />
    </svg>
  );
}

/* ── Pixel-art range slider ── */
function PixelSlider({ value, min, max, step, onChange }: {
  value: number; min: number; max: number; step: number; onChange: (v: number) => void;
}) {
  return (
    <div className="relative w-full flex items-center" style={{ height: 28 }}>
      {/* Track */}
      <div className="absolute w-full h-3 border-4 border-foreground bg-background" style={{ boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.25)' }} />
      {/* Fill */}
      <div
        className="absolute h-3 bg-primary border-r-4 border-foreground"
        style={{ width: `${((value - min) / (max - min)) * 100}%` }}
      />
      {/* Input (invisible, on top) */}
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={e => onChange(Number(e.target.value))}
        className="pixel-range absolute w-full opacity-0 cursor-pointer"
        style={{ height: 28 }}
      />
      {/* Thumb visual */}
      <div
        className="absolute w-5 h-7 bg-accent border-4 border-foreground pointer-events-none"
        style={{
          left: `calc(${((value - min) / (max - min)) * 100}% - 10px)`,
          boxShadow: '2px 2px 0 hsl(var(--foreground))',
        }}
      />
    </div>
  );
}

/* ── Main component ── */
export function TimerControls({
  phase, isRunning,
  onStart, onPause, onReset,
  studyDuration, breakDuration, onDurationsChange,
  sessionsCompleted, candyCount
}: TimerControlsProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-7 w-full max-w-lg mx-auto">

      {/* ── Main Buttons ── */}
      <div className="flex items-center gap-6">
        {isRunning ? (
          <button
            onClick={onPause}
            className="h-14 px-10 font-display text-[10px] tracking-widest transition-all active:translate-x-[4px] active:translate-y-[4px] cursor-pointer"
            style={{ background: '#d97706', color: '#fefce8', border: '4px solid #78350f', boxShadow: '4px 4px 0 #78350f' }}
            data-testid="button-pause"
          >
            PAUSE
          </button>
        ) : (
          <button
            onClick={onStart}
            className="h-14 px-10 font-display text-[10px] tracking-widest transition-all active:translate-x-[4px] active:translate-y-[4px] cursor-pointer"
            style={{ background: '#15803d', color: '#f0fdf4', border: '4px solid #052e16', boxShadow: '4px 4px 0 #052e16' }}
            data-testid="button-start"
          >
            {phase === 'idle' || phase === 'complete' ? 'START' : 'RESUME'}
          </button>
        )}

        <button
          onClick={onReset}
          className="h-14 px-8 font-display text-[10px] tracking-widest transition-all active:translate-x-[4px] active:translate-y-[4px] cursor-pointer"
          style={{ background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', border: '4px solid hsl(var(--foreground))', boxShadow: '4px 4px 0 hsl(var(--foreground))' }}
          data-testid="button-reset"
        >
          RESET
        </button>
      </div>

      {/* ── Candy tray ── */}
      <div
        className="w-full border-4 border-foreground px-5 py-3 flex flex-col items-center gap-2"
        style={{ background: 'hsl(var(--background))', boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.15)' }}
      >
        <span className="font-display text-[8px] tracking-widest text-muted-foreground">
          ★ CANDY REWARDS ★
        </span>
        <div className="flex flex-wrap gap-2 items-center justify-center min-h-[24px]" data-testid="candy-count">
          {candyCount === 0 ? (
            <span className="font-display text-[8px] text-muted-foreground/60">earn candy by studying!</span>
          ) : (
            <>
              {Array.from({ length: Math.min(candyCount, 12) }).map((_, i) => (
                <PixelCandy key={i} />
              ))}
              {candyCount > 12 && (
                <span className="font-display text-[9px] font-bold" style={{ color: '#be185d' }}>
                  +{candyCount - 12}
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* ── Settings + Cycles footer ── */}
      <div className="w-full flex justify-between items-center border-t-4 border-dashed border-foreground/40 pt-5">

        {/* Settings toggle */}
        <div className="flex flex-col gap-0">
          <button
            onClick={() => setSettingsOpen(o => !o)}
            className="font-display text-[9px] tracking-widest px-4 py-2 border-4 border-foreground transition-all active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
            style={{ background: 'hsl(var(--muted))', boxShadow: '3px 3px 0 hsl(var(--foreground))' }}
            data-testid="button-settings"
          >
            {settingsOpen ? '▲ SETTINGS' : '▼ SETTINGS'}
          </button>
        </div>

        {/* Cycles counter */}
        <div
          className="flex items-center gap-3 px-4 py-2 border-4 border-foreground font-display text-[9px]"
          style={{ background: 'hsl(var(--card))', boxShadow: '3px 3px 0 hsl(var(--foreground))' }}
          title={`${sessionsCompleted} cycles completed`}
          data-testid="text-cycles"
        >
          <span className="text-muted-foreground">CYCLES</span>
          <span className="text-foreground text-[12px]">{sessionsCompleted}</span>
        </div>
      </div>

      {/* ── Settings panel (inline pixel menu) ── */}
      {settingsOpen && (
        <div
          className="w-full border-4 border-foreground p-5 flex flex-col gap-5"
          style={{ background: 'hsl(var(--card))', boxShadow: '6px 6px 0 hsl(var(--foreground))' }}
        >
          <div className="font-display text-[9px] tracking-widest text-center text-muted-foreground border-b-4 border-dashed border-foreground/30 pb-3">
            ─── TIMER CONFIG ───
          </div>

          {/* Study duration */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="font-display text-[9px] tracking-widest">STUDY</span>
              <div
                className="font-display text-[11px] px-3 py-1 border-4 border-foreground min-w-[56px] text-center tabular-nums"
                style={{ background: '#15803d', color: '#f0fdf4', boxShadow: '2px 2px 0 #052e16' }}
              >
                {studyDuration}m
              </div>
            </div>
            <PixelSlider
              value={studyDuration} min={5} max={60} step={5}
              onChange={v => onDurationsChange(v, breakDuration)}
            />
          </div>

          {/* Break duration */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="font-display text-[9px] tracking-widest">BREAK</span>
              <div
                className="font-display text-[11px] px-3 py-1 border-4 border-foreground min-w-[56px] text-center tabular-nums"
                style={{ background: '#d97706', color: '#fefce8', boxShadow: '2px 2px 0 #78350f' }}
              >
                {breakDuration}m
              </div>
            </div>
            <PixelSlider
              value={breakDuration} min={1} max={30} step={1}
              onChange={v => onDurationsChange(studyDuration, v)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
