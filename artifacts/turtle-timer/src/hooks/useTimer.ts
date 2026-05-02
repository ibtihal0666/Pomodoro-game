import { useState, useEffect, useRef, useCallback } from 'react';
import { playChime } from '@/lib/audio';

export type Phase = 'idle' | 'study' | 'break' | 'complete';

interface TimerState {
  phase: Phase;
  studyDuration: number; // in minutes
  breakDuration: number; // in minutes
  secondsLeft: number;
  totalSeconds: number;
  sessionsCompleted: number;
  isRunning: boolean;
}

const DEFAULT_STATE: TimerState = {
  phase: 'idle',
  studyDuration: 25,
  breakDuration: 5,
  secondsLeft: 25 * 60,
  totalSeconds: 25 * 60,
  sessionsCompleted: 0,
  isRunning: false,
};

export function useTimer() {
  const [state, setState] = useState<TimerState>(() => {
    const saved = localStorage.getItem('shell-quest-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...parsed, isRunning: false }; // Always pause on load
      } catch (e) {}
    }
    return DEFAULT_STATE;
  });

  const lastTickRef = useRef<number>(Date.now());

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('shell-quest-state', JSON.stringify(state));
  }, [state]);

  const setDurations = (studyMinutes: number, breakMinutes: number) => {
    setState(prev => {
      // If idle, update the current timer
      if (prev.phase === 'idle') {
        return {
          ...prev,
          studyDuration: studyMinutes,
          breakDuration: breakMinutes,
          secondsLeft: studyMinutes * 60,
          totalSeconds: studyMinutes * 60
        };
      }
      return {
        ...prev,
        studyDuration: studyMinutes,
        breakDuration: breakMinutes
      };
    });
  };

  const start = useCallback(() => {
    lastTickRef.current = Date.now();
    setState(prev => {
      if (prev.phase === 'idle' || prev.phase === 'complete') {
        return {
          ...prev,
          isRunning: true,
          phase: 'study',
          secondsLeft: prev.studyDuration * 60,
          totalSeconds: prev.studyDuration * 60
        };
      }
      return { ...prev, isRunning: true };
    });
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      phase: 'idle',
      isRunning: false,
      secondsLeft: prev.studyDuration * 60,
      totalSeconds: prev.studyDuration * 60
    }));
  }, []);

  // Main timer loop
  useEffect(() => {
    if (!state.isRunning) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const delta = Math.floor((now - lastTickRef.current) / 1000);
      
      if (delta >= 1) {
        lastTickRef.current = now;
        
        setState(prev => {
          const nextSeconds = prev.secondsLeft - delta;
          
          if (nextSeconds <= 0) {
            playChime();
            
            // Phase transition
            if (prev.phase === 'study') {
              return {
                ...prev,
                phase: 'break',
                secondsLeft: prev.breakDuration * 60,
                totalSeconds: prev.breakDuration * 60
              };
            } else if (prev.phase === 'break') {
              return {
                ...prev,
                phase: 'complete',
                isRunning: false,
                secondsLeft: 0,
                totalSeconds: 1,
                sessionsCompleted: prev.sessionsCompleted + 1
              };
            }
          }
          
          return { ...prev, secondsLeft: Math.max(0, nextSeconds) };
        });
      }
    }, 100); // Check frequently to handle tab backgrounding reasonably well

    return () => clearInterval(interval);
  }, [state.isRunning]);

  // Tab visibility correction (for when the browser aggressively throttles intervals)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && state.isRunning) {
        // We resync the delta
        const now = Date.now();
        const delta = Math.floor((now - lastTickRef.current) / 1000);
        if (delta > 1) {
            lastTickRef.current = now;
            setState(prev => {
                const nextSeconds = prev.secondsLeft - delta;
                if (nextSeconds <= 0) {
                    // Transition (simplified for visibility jump)
                    playChime();
                    if (prev.phase === 'study') {
                        return {
                            ...prev,
                            phase: 'break',
                            secondsLeft: prev.breakDuration * 60,
                            totalSeconds: prev.breakDuration * 60
                        };
                    } else if (prev.phase === 'break') {
                        return {
                            ...prev,
                            phase: 'complete',
                            isRunning: false,
                            secondsLeft: 0,
                            totalSeconds: 1,
                            sessionsCompleted: prev.sessionsCompleted + 1
                        };
                    }
                }
                return { ...prev, secondsLeft: Math.max(0, nextSeconds) };
            });
        }
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [state.isRunning]);

  // Calculate total progress across the whole study+break cycle
  let totalProgress = 0; // 0 to 1
  if (state.phase === 'study') {
    // 0 to 0.7
    const phaseProgress = 1 - (state.secondsLeft / Math.max(1, state.totalSeconds));
    totalProgress = phaseProgress * 0.7;
  } else if (state.phase === 'break') {
    // 0.7 to 1.0
    const phaseProgress = 1 - (state.secondsLeft / Math.max(1, state.totalSeconds));
    totalProgress = 0.7 + (phaseProgress * 0.3);
  } else if (state.phase === 'complete') {
    totalProgress = 1;
  }

  return {
    ...state,
    totalProgress,
    start,
    pause,
    reset,
    setDurations
  };
}
