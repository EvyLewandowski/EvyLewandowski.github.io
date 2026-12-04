/**
 * Carte Musique : notes, mélodie et sons.
 * Les sons sont synthétisés avec la Web Audio API (aucun échantillon, aucun enregistrement) :
 * il n'y a donc pas de licence de sons à créditer.
 * Notes en numéros MIDI : 60 = do central (C4).
 */

export type Lang = 'fr' | 'en';

const NAMES = {
  fr: ['Do', 'Ré♭', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'],
  en: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'],
};
/** Lettre de chaque demi-ton (0 = do … 6 = si), avec les altérations écrites en bémols. */
const LETTER = [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6];
const FLAT = [false, true, false, true, false, false, true, false, true, false, true, false];

export function noteName(midi: number, lang: Lang): string {
  return NAMES[lang][midi % 12];
}

/** Position diatonique (do0 = 0, ré0 = 1…) et altération. */
export function noteStep(midi: number): { step: number; flat: boolean } {
  const pc = midi % 12;
  const octave = Math.floor(midi / 12) - 1;
  return { step: LETTER[pc] + 7 * octave, flat: FLAT[pc] };
}

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** 'Ab5' → 80 */
export function midi(name: string): number {
  const m = name.match(/^([A-G])(b?)(\d)$/);
  if (!m) throw new Error(`Note inconnue : ${name}`);
  return PC[m[1]] - (m[2] ? 1 : 0) + 12 * (Number(m[3]) + 1);
}

export const freq = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/* ---------- Violon ---------- */
/** Cordes à vide : sol3, ré4, la4, mi5 (de la plus grave à la plus aiguë). */
export const STRINGS = [midi('G3'), midi('D4'), midi('A4'), midi('E5')];
/** Huit positions par corde : la corde à vide, puis sept demi-tons. */
export const POSITIONS = 8;

/** Corde et position pour jouer une note (la corde la plus aiguë possible, position la plus basse). */
export function violinPlace(m: number): { string: number; pos: number } | null {
  for (let s = STRINGS.length - 1; s >= 0; s--) {
    const pos = m - STRINGS[s];
    if (pos >= 0 && pos < POSITIONS) return { string: s, pos };
  }
  return null;
}

/* ---------- Piano ---------- */
/** Deux octaves : de do3 (C3) à si4 (B4). Les notes sous le do central s'écrivent en clé de fa. */
export const PIANO_LOW = midi('C3');
export const PIANO_KEYS = 24;

/* ---------- Clair de lune ----------
 * Mélodie simplifiée des premières mesures de Clair de lune (Debussy, Suite bergamasque),
 * œuvre du domaine public : la voix supérieure seulement, en ré bémol majeur.
 * Durées en croches (la pièce est à 9/8). À relire par Evy, qui peut corriger cette liste.
 * Au piano (clavier do3 → si4), la mélodie est jouée une octave plus bas.
 */
export const MELODY: [string, number][] = [
  ['Ab5', 9],
  ['Gb5', 3], ['Ab5', 3], ['Gb5', 3],
  ['F5', 3], ['Gb5', 3], ['F5', 3],
  ['Eb5', 3], ['F5', 3], ['Eb5', 3],
  ['Db5', 3], ['Eb5', 3], ['Db5', 3],
  ['C5', 3], ['Db5', 3], ['C5', 3],
  ['Bb4', 3], ['C5', 3], ['Bb4', 3],
  ['Ab4', 9],
];
/** Durée d'une croche, en secondes. */
export const EIGHTH = 0.32;

/* ---------- Son (Web Audio) ---------- */
export class Synth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private voices: { stop: (t: number) => void }[] = [];
  muted = false;

  /** Garde la trace des dernières voix pour pouvoir les arrêter. */
  private track(v: { stop: (t: number) => void }) {
    this.voices.push(v);
    if (this.voices.length > 48) this.voices.splice(0, this.voices.length - 48);
  }

  /** Le contexte audio n'est créé qu'au premier geste du visiteur. */
  private ensure(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.25;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  get now(): number {
    return this.ensure().currentTime;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.25, this.ctx.currentTime, 0.02);
  }

  stopAll() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.voices.forEach((v) => v.stop(t));
    this.voices = [];
  }

  /** Violon : deux dents de scie légèrement désaccordées, filtrées, avec un vibrato qui s'installe. */
  violin(m: number, dur = 0.9, at?: number) {
    const ctx = this.ensure();
    const t = at ?? ctx.currentTime;
    const f = freq(m);
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2400;
    filter.Q.value = 1.2;
    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = 900;
    body.gain.value = 5;
    const oscs = [0, 4].map((cents) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = cents;
      o.connect(filter);
      return o;
    });
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.6;
    lfoGain.gain.setValueAtTime(0, t);
    lfoGain.gain.linearRampToValueAtTime(f * 0.007, t + 0.35);
    lfo.connect(lfoGain);
    oscs.forEach((o) => lfoGain.connect(o.frequency));
    filter.connect(body).connect(gain).connect(this.master!);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.45, t + 0.09);
    gain.gain.linearRampToValueAtTime(0.36, t + 0.3);
    gain.gain.setValueAtTime(0.36, t + dur);
    gain.gain.linearRampToValueAtTime(0, t + dur + 0.25);
    const end = t + dur + 0.3;
    [...oscs, lfo].forEach((o) => {
      o.start(t);
      o.stop(end);
    });
    this.track({
      stop: (now) => {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0, now, 0.03);
        [...oscs, lfo].forEach((o) => {
          try {
            o.stop(now + 0.15);
          } catch {
            /* déjà arrêté */
          }
        });
      },
    });
  }

  /** Piano : attaque nette et extinction progressive, avec quelques harmoniques. */
  piano(m: number, dur = 1.2, at?: number) {
    const ctx = this.ensure();
    const t = at ?? ctx.currentTime;
    const f = freq(m);
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 3800;
    filter.connect(gain).connect(this.master!);
    const parts: [OscillatorType, number, number][] = [
      ['triangle', 1, 0.6],
      ['sine', 2, 0.22],
      ['sine', 3, 0.08],
    ];
    const oscs = parts.map(([type, mult, level]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = f * mult;
      g.gain.value = level;
      o.connect(g).connect(filter);
      return o;
    });
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.7, t + 0.006);
    gain.gain.setTargetAtTime(0.0001, t + 0.02, 0.45);
    gain.gain.setTargetAtTime(0, t + dur, 0.08);
    const end = t + dur + 0.6;
    oscs.forEach((o) => {
      o.start(t);
      o.stop(end);
    });
    this.track({
      stop: (now) => {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0, now, 0.03);
        oscs.forEach((o) => {
          try {
            o.stop(now + 0.15);
          } catch {
            /* déjà arrêté */
          }
        });
      },
    });
  }
}
