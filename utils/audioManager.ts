// Simple audio feedback for session events

class AudioManager {
  private ctx: AudioContext | null = null;

  private getCtx(): AudioContext {
    if (!this.ctx) this.ctx = new AudioContext();
    return this.ctx;
  }

  playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    try {
      const ctx = this.getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {}
  }

  // Set completed beep
  setComplete() { this.playTone(880, 0.15, 'sine'); }

  // PR celebration
  prAlert() {
    this.playTone(523, 0.1, 'sine');
    setTimeout(() => this.playTone(659, 0.1, 'sine'), 120);
    setTimeout(() => this.playTone(784, 0.15, 'sine'), 240);
    setTimeout(() => this.playTone(1047, 0.3, 'sine'), 380);
  }

  // Rest timer done
  restDone() {
    this.playTone(660, 0.2, 'square');
    setTimeout(() => this.playTone(660, 0.2, 'square'), 250);
    setTimeout(() => this.playTone(880, 0.3, 'square'), 500);
  }

  // Workout complete
  workoutComplete() {
    [523, 659, 784, 1047].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.25, 'sine'), i * 200);
    });
  }
}

export const audioManager = new AudioManager();
