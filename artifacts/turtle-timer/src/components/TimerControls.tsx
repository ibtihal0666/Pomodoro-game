import React, { useState } from 'react';
import { Phase } from '@/hooks/useTimer';
import { playClick } from '@/lib/audio';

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

/* ── Pixel candy ── */
function Candy() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" style={{ imageRendering: 'pixelated', display: 'inline-block' }}>
      <rect x="0"  y="4"  width="4"  height="6"  fill="#f9a8d4" />
      <rect x="1"  y="2"  width="2"  height="10" fill="#fbcfe8" />
      <rect x="4"  y="0"  width="10" height="14" fill="#f472b6" />
      <rect x="5"  y="1"  width="8"  height="5"  fill="#fbcfe8" />
      <rect x="14" y="4"  width="4"  height="6"  fill="#f9a8d4" />
      <rect x="15" y="2"  width="2"  height="10" fill="#fbcfe8" />
      <rect x="6"  y="2"  width="3"  height="2"  fill="#fdf2f8" />
    </svg>
  );
}

/* ── Pixel range slider ── */
function PixelSlider({
  value, min, max, step, onChange
}: { value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="relative w-full flex items-center" style={{ height: 32 }}>
      {/* Track */}
      <div className="absolute w-full h-3 border-2" style={{ background: '#d1fae5', borderColor: '#6ee7b7', boxShadow: 'inset 1px 1px 0 #a7f3d0' }} />
      {/* Fill */}
      <div className="absolute h-3" style={{ width: `${pct}%`, background: '#10b981', borderRight: '2px solid #065f46' }} />
      {/* Invisible input */}
      <input
        type="range" value={value} min={min} max={max} step={step}
        onChange={e => onChange(Number(e.target.value))}
        onMouseDown={() => playClick()}
        className="pixel-range absolute w-full opacity-0 cursor-pointer"
        style={{ height: 32 }}
      />
      {/* Thumb */}
      <div
        className="absolute w-5 h-7 border-2 pointer-events-none"
        style={{ left: `calc(${pct}% - 10px)`, background: '#f59e0b', borderColor: '#92400e', boxShadow: '2px 2px 0 #92400e' }}
      />
    </div>
  );
}

export function TimerControls({
  phase, isRunning, onStart, onPause, onReset,
  studyDuration, breakDuration, onDurationsChange,
  sessionsCompleted, candyCount
}: TimerControlsProps) {
  const [settings, setSettings] = useState(false);

  const btn = (onClick: () => void, label: string, style: React.CSSProperties, testId: string) => (
    <button
      onClick={() => { playClick(); onClick(); }}
      data-testid={testId}
      className="font-display tracking-widest transition-all cursor-pointer select-none active:translate-y-[2px] active:translate-x-[2px]"
      style={{
        fontSize: 'clamp(8px, 2vw, 10px)',
        height: 52,
        minWidth: 100,
        padding: '0 20px',
        border: '3px solid',
        ...style,
      }}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col items-center w-full gap-5">

      {/* Main buttons */}
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {isRunning
          ? btn(onPause,  'PAUSE',                    { background: '#fde68a', color: '#78350f', borderColor: '#d97706', boxShadow: '3px 3px 0 #d97706' }, 'button-pause')
          : btn(onStart,  phase === 'idle' || phase === 'complete' ? 'START' : 'RESUME', { background: '#6ee7b7', color: '#064e3b', borderColor: '#10b981', boxShadow: '3px 3px 0 #10b981' }, 'button-start')
        }
        {btn(onReset, 'RESET', { background: '#f1f5f9', color: '#334155', borderColor: '#94a3b8', boxShadow: '3px 3px 0 #94a3b8' }, 'button-reset')}
      </div>

      {/* Candy tray */}
      <div
        className="w-full max-w-sm flex flex-col items-center gap-2 py-3 px-4 border-2"
        style={{ background: '#fff7fb', borderColor: '#f9a8d4', boxShadow: '3px 3px 0 #f9a8d4' }}
      >
        <span className="font-display text-[7px] tracking-widest" style={{ color: '#9d174d' }}>
          ★ CANDY REWARDS ★
        </span>
        <div className="flex flex-wrap gap-2 justify-center min-h-[22px]" data-testid="candy-count">
          {candyCount === 0
            ? <span className="font-display text-[7px]" style={{ color: '#fbb6ce' }}>earn candy by studying!</span>
            : <>
                {Array.from({ length: Math.min(candyCount, 12) }).map((_, i) => <Candy key={i} />)}
                {candyCount > 12 && <span className="font-display text-[8px] font-bold" style={{ color: '#be185d' }}>+{candyCount - 12}</span>}
              </>
          }
        </div>
      </div>

      {/* Footer row: settings + cycles */}
      <div className="flex justify-between items-center w-full max-w-sm gap-3">
        <button
          onClick={() => { playClick(); setSettings(o => !o); }}
          data-testid="button-settings"
          className="font-display tracking-widest cursor-pointer select-none active:translate-y-[1px] transition-all px-4 py-2 border-2"
          style={{
            fontSize: 'clamp(7px, 1.5vw, 9px)',
            background: '#f0fdf4', color: '#065f46',
            borderColor: '#6ee7b7', boxShadow: '2px 2px 0 #6ee7b7',
          }}
        >
          {settings ? '▲ SETTINGS' : '▼ SETTINGS'}
        </button>

        <div
          className="flex items-center gap-2 px-4 py-2 border-2 font-display"
          style={{ fontSize: 'clamp(7px, 1.5vw, 9px)', background: '#f0fdf4', borderColor: '#6ee7b7', boxShadow: '2px 2px 0 #6ee7b7', color: '#065f46' }}
          data-testid="text-cycles"
        >
          <span style={{ color: '#6ee7b7' }}>CYCLES</span>
          <span style={{ fontSize: 'clamp(10px, 2.5vw, 14px)' }}>{sessionsCompleted}</span>
        </div>
      </div>

      {/* Settings panel */}
      {settings && (
        <div
          className="w-full max-w-sm flex flex-col gap-5 p-5 border-2"
          style={{ background: '#f0fdf4', borderColor: '#6ee7b7', boxShadow: '4px 4px 0 #6ee7b7' }}
        >
          <p className="font-display text-center tracking-widest" style={{ fontSize: 'clamp(7px, 1.5vw, 9px)', color: '#065f46' }}>
            ─── TIMER SETTINGS ───
          </p>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="font-display tracking-widest" style={{ fontSize: 'clamp(7px, 1.5vw, 9px)', color: '#065f46' }}>STUDY</span>
              <span className="font-display px-3 py-1 border-2" style={{ fontSize: 'clamp(8px, 2vw, 11px)', background: '#6ee7b7', borderColor: '#10b981', color: '#064e3b', boxShadow: '1px 1px 0 #10b981' }}>
                {studyDuration}m
              </span>
            </div>
            <PixelSlider value={studyDuration} min={5} max={60} step={5} onChange={v => onDurationsChange(v, breakDuration)} />
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="font-display tracking-widest" style={{ fontSize: 'clamp(7px, 1.5vw, 9px)', color: '#065f46' }}>BREAK</span>
              <span className="font-display px-3 py-1 border-2" style={{ fontSize: 'clamp(8px, 2vw, 11px)', background: '#fde68a', borderColor: '#d97706', color: '#78350f', boxShadow: '1px 1px 0 #d97706' }}>
                {breakDuration}m
              </span>
            </div>
            <PixelSlider value={breakDuration} min={1} max={30} step={1} onChange={v => onDurationsChange(studyDuration, v)} />
          </div>
        </div>
      )}

    </div>
  );
}
