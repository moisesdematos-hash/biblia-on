// src/services/contemplativeAudioService.ts
// Motor de Áudio Contemplativo 100% Offline (Web Audio API)
// Sintetiza Harpa Antiga de Davi, Águas da Galileia, Noite no Monte das Oliveiras e Santuário de Paz.

export type SoundscapeId =
  | 'harp_david'
  | 'galilee_waters'
  | 'olive_mount_night'
  | 'eden_sanctuary';

export interface SoundscapePreset {
  id: SoundscapeId;
  name: string;
  shortName: string;
  icon: string;
  subtitle: string;
  scriptureRef: string;
}

export const SOUNDSCAPE_PRESETS: SoundscapePreset[] = [
  {
    id: 'harp_david',
    name: 'Harpa de Davi',
    shortName: 'Harpa de Davi',
    icon: '🎵',
    subtitle: 'Acordes suaves de lira hebraica antiga para meditação e paz',
    scriptureRef: '1 Samuel 16:23'
  },
  {
    id: 'galilee_waters',
    name: 'Águas da Galileia',
    shortName: 'Mar da Galileia',
    icon: '🌊',
    subtitle: 'Ondas mansas e brisa tranquila à beira do mar sereno',
    scriptureRef: 'Salmo 23:2'
  },
  {
    id: 'olive_mount_night',
    name: 'Monte das Oliveiras',
    shortName: 'Monte das Oliveiras',
    icon: '🌙',
    subtitle: 'Brisa noturna serena e harmonia suave para oração silenciosa',
    scriptureRef: 'Lucas 6:12'
  },
  {
    id: 'eden_sanctuary',
    name: 'Harpa & Águas Tranquilas',
    shortName: 'Harpa & Águas',
    icon: '🌿',
    subtitle: 'Riacho calmo acompanhado de notas delicadas de harpa antiga',
    scriptureRef: 'Salmo 46:4'
  }
];

export interface ContemplativeState {
  isPlaying: boolean;
  presetId: SoundscapeId;
  volume: number; // 0.0 a 1.0
  isSereneVisual: boolean;
  isDucked: boolean;
}

const STORAGE_KEY_PRESET = 'biblia_on_contemplative_preset';
const STORAGE_KEY_VOLUME = 'biblia_on_contemplative_volume';
const STORAGE_KEY_VISUAL = 'biblia_on_contemplative_visual';

// Escala Dórica / Pentatônica Hebraica suave em Ré (D3 a D5)
const HARP_SCALE_FREQS = [
  146.83, // D3
  164.81, // E3
  174.61, // F3
  220.00, // A3
  246.94, // B3
  293.66, // D4
  329.63, // E4
  349.23, // F4
  440.00, // A4
  523.25, // C5
  587.33  // D5
];

// Padrões melódicos suaves para evitar repetição mecânica
const HARP_PHRASES: number[][] = [
  [0, 3, 5, 7, 8, 5],
  [2, 5, 8, 9, 8, 5],
  [0, 1, 3, 5, 6, 3],
  [3, 5, 8, 10, 8, 7],
  [0, 3, 7, 5, 3, 1],
  [5, 8, 7, 5, 3, 0]
];

class ContemplativeAudioService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private reverbInput: GainNode | null = null;

  private activeNodes: AudioNode[] = [];
  private activeOscillators: OscillatorNode[] = [];
  private activeSources: AudioBufferSourceNode[] = [];
  private harpTimer: ReturnType<typeof setTimeout> | null = null;

  private phraseIndex = 0;
  private noteInPhraseIndex = 0;

  private state: ContemplativeState = {
    isPlaying: false,
    presetId: this.loadSavedPreset(),
    volume: this.loadSavedVolume(),
    isSereneVisual: this.loadSavedVisual(),
    isDucked: false
  };

  private listeners = new Set<(state: ContemplativeState) => void>();

  private loadSavedPreset(): SoundscapeId {
    if (typeof window === 'undefined') return 'harp_david';
    const saved = localStorage.getItem(STORAGE_KEY_PRESET) as SoundscapeId | null;
    if (saved && SOUNDSCAPE_PRESETS.some(p => p.id === saved)) {
      return saved;
    }
    return 'harp_david';
  }

  private loadSavedVolume(): number {
    if (typeof window === 'undefined') return 0.38;
    const saved = parseFloat(localStorage.getItem(STORAGE_KEY_VOLUME) || '');
    if (!Number.isNaN(saved) && saved >= 0 && saved <= 1) {
      return saved;
    }
    return 0.38;
  }

  private loadSavedVisual(): boolean {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem(STORAGE_KEY_VISUAL);
    return saved === null ? true : saved === 'true';
  }

  public getState(): ContemplativeState {
    return { ...this.state };
  }

  public subscribe(listener: (state: ContemplativeState) => void): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const snapshot = this.getState();
    this.listeners.forEach(fn => fn(snapshot));
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.duckGain = this.ctx.createGain();

      this.masterGain.gain.value = 0.0001;
      this.duckGain.gain.value = this.state.isDucked ? 0.22 : 1.0;

      // Eco suave de santuário (delay estéreo com filtro passa-baixas)
      this.reverbInput = this.ctx.createGain();
      this.reverbInput.gain.value = 0.42;

      const delayA = this.ctx.createDelay(1.5);
      delayA.delayTime.value = 0.37;
      const delayB = this.ctx.createDelay(1.5);
      delayB.delayTime.value = 0.59;

      const feedbackA = this.ctx.createGain();
      feedbackA.gain.value = 0.34;
      const feedbackB = this.ctx.createGain();
      feedbackB.gain.value = 0.28;

      const dampFilter = this.ctx.createBiquadFilter();
      dampFilter.type = 'lowpass';
      dampFilter.frequency.value = 1150;

      this.reverbInput.connect(delayA);
      this.reverbInput.connect(delayB);

      delayA.connect(dampFilter);
      delayB.connect(dampFilter);

      dampFilter.connect(feedbackA);
      feedbackA.connect(delayA);

      dampFilter.connect(feedbackB);
      feedbackB.connect(delayB);

      dampFilter.connect(this.duckGain);

      this.duckGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private clearActiveSoundscape(): void {
    if (this.harpTimer) {
      clearTimeout(this.harpTimer);
      this.harpTimer = null;
    }

    this.activeOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {}
    });
    this.activeOscillators = [];

    this.activeSources.forEach(src => {
      try {
        src.stop();
        src.disconnect();
      } catch {}
    });
    this.activeSources = [];

    this.activeNodes.forEach(node => {
      try {
        node.disconnect();
      } catch {}
    });
    this.activeNodes = [];
  }

  private createBrownNoiseBuffer(ctx: AudioContext, durationSeconds: number = 5): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * durationSeconds;
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const output = buffer.getChannelData(channel);
      let lastOut = 0.0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        output[i] = lastOut * 3.2;
      }
      // Crossfade suave nas extremidades para loop perfeito sem cliques
      const fadeSamples = Math.floor(sampleRate * 0.15);
      for (let i = 0; i < fadeSamples; i++) {
        const ratio = i / fadeSamples;
        output[length - fadeSamples + i] =
          output[length - fadeSamples + i] * (1 - ratio) + output[i] * ratio;
      }
    }
    return buffer;
  }

  private pluckHarpNote(freq: number, velocity: number = 0.22): void {
    if (!this.ctx || !this.duckGain || !this.reverbInput || !this.state.isPlaying) return;

    const now = this.ctx.currentTime;

    // Oscilador principal (triângulo caloroso como corda de harpa)
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    // Harmónico suave de oitava superior (brilho cristalino natural)
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.18, now);

    // Filtro passa-baixas com decaimento natural de corda dedilhada
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 6.5, 2400), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 340), now + 2.6);

    // Envelope suave de dedilhado
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);

    filter.connect(env);
    env.connect(this.duckGain);
    env.connect(this.reverbInput);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.8);
    osc2.stop(now + 3.8);

    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        osc2Gain.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {}
    };
  }

  private startHarpLoop(sparse: boolean = false): void {
    const scheduleNext = () => {
      if (!this.state.isPlaying) return;

      const phrase = HARP_PHRASES[this.phraseIndex % HARP_PHRASES.length];
      const scaleIdx = phrase[this.noteInPhraseIndex % phrase.length];
      // No modo santuário, preferimos notas médias-agudas cristalinas
      const adjustedIdx = sparse ? Math.min(scaleIdx + 2, HARP_SCALE_FREQS.length - 1) : scaleIdx;
      const freq = HARP_SCALE_FREQS[adjustedIdx];

      const velocity = (sparse ? 0.14 : 0.2) * (0.85 + Math.random() * 0.28);
      this.pluckHarpNote(freq, velocity);

      // Ocasionalmente dedilha um acorde suave de 2 notas no início da frase
      if (this.noteInPhraseIndex === 0 && !sparse && Math.random() > 0.35) {
        const harmonyFreq = HARP_SCALE_FREQS[Math.min(adjustedIdx + 3, HARP_SCALE_FREQS.length - 1)];
        setTimeout(() => {
          if (this.state.isPlaying) {
            this.pluckHarpNote(harmonyFreq, velocity * 0.65);
          }
        }, 160);
      }

      this.noteInPhraseIndex++;
      let delayMs = sparse
        ? 2200 + Math.random() * 1600
        : 1350 + Math.random() * 950;

      if (this.noteInPhraseIndex >= phrase.length) {
        this.noteInPhraseIndex = 0;
        this.phraseIndex = (this.phraseIndex + 1) % HARP_PHRASES.length;
        // Pausa respiratória natural no fim da frase musical
        delayMs += sparse ? 2000 : 1250;
      }

      this.harpTimer = setTimeout(scheduleNext, delayMs);
    };

    scheduleNext();
  }

  private startWarmPad(freqs: number[], baseGain: number, breathHz: number = 0.08): void {
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;

    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(360, now);

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(baseGain, now);

    // LFO muito lento para o som "respirar" suavemente
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(breathHz, now);

    const lfoDepth = this.ctx.createGain();
    lfoDepth.gain.setValueAtTime(baseGain * 0.38, now);

    lfo.connect(lfoDepth);
    lfoDepth.connect(padGain.gain);
    lfo.start(now);

    freqs.forEach((f) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(padFilter);
      osc.start(now);
      this.activeOscillators.push(osc);
    });

    padFilter.connect(padGain);
    padGain.connect(this.duckGain);

    this.activeOscillators.push(lfo);
    this.activeNodes.push(padFilter, padGain, lfoDepth);
  }

  private startNatureTexture(mode: 'waves' | 'breeze' | 'stream'): void {
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;

    const buffer = this.createBrownNoiseBuffer(this.ctx, 6);
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = this.ctx.createBiquadFilter();
    const texGain = this.ctx.createGain();

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    const filterLfoDepth = this.ctx.createGain();
    const gainLfoDepth = this.ctx.createGain();

    if (mode === 'waves') {
      // Águas da Galileia: ondas mansas com movimento regular e tranquilo
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(360, now);
      texGain.gain.setValueAtTime(0.24, now);
      lfo.frequency.setValueAtTime(0.11, now);
      filterLfoDepth.gain.setValueAtTime(210, now);
      gainLfoDepth.gain.setValueAtTime(0.11, now);
    } else if (mode === 'breeze') {
      // Brisa no Monte das Oliveiras: vento suave nas folhas
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(340, now);
      filter.Q.setValueAtTime(1.1, now);
      texGain.gain.setValueAtTime(0.18, now);
      lfo.frequency.setValueAtTime(0.07, now);
      filterLfoDepth.gain.setValueAtTime(140, now);
      gainLfoDepth.gain.setValueAtTime(0.06, now);
    } else {
      // Riacho tranquilo de fundo para a Harpa
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now);
      texGain.gain.setValueAtTime(0.14, now);
      lfo.frequency.setValueAtTime(0.15, now);
      filterLfoDepth.gain.setValueAtTime(120, now);
      gainLfoDepth.gain.setValueAtTime(0.035, now);
    }

    lfo.connect(filterLfoDepth);
    filterLfoDepth.connect(filter.frequency);

    lfo.connect(gainLfoDepth);
    gainLfoDepth.connect(texGain.gain);

    source.connect(filter);
    filter.connect(texGain);
    texGain.connect(this.duckGain);

    source.start(now);
    lfo.start(now);

    this.activeSources.push(source);
    this.activeOscillators.push(lfo);
    this.activeNodes.push(filter, texGain, filterLfoDepth, gainLfoDepth);
  }

  private buildCurrentSoundscape(): void {
    this.clearActiveSoundscape();
    if (!this.ctx) return;

    switch (this.state.presetId) {
      case 'harp_david':
        this.startWarmPad([73.42, 110.0], 0.055, 0.06);
        this.startHarpLoop(false);
        break;

      case 'galilee_waters':
        this.startNatureTexture('waves');
        this.startWarmPad([146.83, 220.0], 0.03, 0.05);
        break;

      case 'olive_mount_night':
        this.startNatureTexture('breeze');
        this.startWarmPad([146.83, 174.61, 220.0], 0.045, 0.065);
        break;

      case 'eden_sanctuary':
        this.startNatureTexture('stream');
        this.startWarmPad([73.42, 146.83], 0.035, 0.055);
        this.startHarpLoop(true);
        break;
    }
  }

  public start(presetId?: SoundscapeId): void {
    if (presetId) {
      this.state.presetId = presetId;
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY_PRESET, presetId);
      }
    }

    const ctx = this.ensureAudioContext();
    if (!ctx || !this.masterGain) return;

    this.state.isPlaying = true;
    this.buildCurrentSoundscape();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(Math.max(this.state.volume, 0.0001), now + 1.1);

    this.notify();
  }

  public stop(): void {
    if (!this.state.isPlaying) return;
    this.state.isPlaying = false;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);

      setTimeout(() => {
        if (!this.state.isPlaying) {
          this.clearActiveSoundscape();
        }
      }, 600);
    } else {
      this.clearActiveSoundscape();
    }

    this.notify();
  }

  public toggle(): void {
    if (this.state.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  public selectPreset(presetId: SoundscapeId): void {
    this.state.presetId = presetId;
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_PRESET, presetId);
    }

    if (this.state.isPlaying) {
      this.buildCurrentSoundscape();
    } else {
      this.start(presetId);
      return;
    }

    this.notify();
  }

  public setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    this.state.volume = clamped;
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_VOLUME, String(clamped));
    }

    if (this.ctx && this.masterGain && this.state.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(Math.max(clamped, 0.0001), now, 0.08);
    }

    this.notify();
  }

  public setSereneVisual(enabled: boolean): void {
    this.state.isSereneVisual = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_VISUAL, String(enabled));
    }
    this.notify();
  }

  /**
   * Atenuação inteligente: reduz suavemente a trilha de fundo quando a personagem
   * está a falar ou quando o utilizador ativa o microfone.
   */
  public setDucked(ducked: boolean): void {
    if (this.state.isDucked === ducked) return;
    this.state.isDucked = ducked;

    if (this.ctx && this.duckGain) {
      const now = this.ctx.currentTime;
      this.duckGain.gain.cancelScheduledValues(now);
      this.duckGain.gain.setTargetAtTime(ducked ? 0.22 : 1.0, now, 0.25);
    }

    this.notify();
  }
}

export const contemplativeAudioService = new ContemplativeAudioService();
