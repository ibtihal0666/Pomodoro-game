export function playChime() {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create a smooth envelope
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    // Set up a gentle chime sound (triangle wave)
    oscillator.type = 'triangle';
    
    const now = audioCtx.currentTime;
    
    // Frequencies for a pleasant major third chord arpeggio
    const freqs = [523.25, 659.25, 783.99]; // C5, E5, G5
    
    // Short melody
    freqs.forEach((freq, i) => {
      setTimeout(() => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        
        // Envelope: quick attack, slow decay
        gain.gain.setValueAtTime(0, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.0);
        
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 1.1);
      }, i * 150);
    });
    
  } catch (e) {
    console.error("Audio playback failed", e);
  }
}
