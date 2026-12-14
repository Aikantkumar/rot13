import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';

export type EnigmaModel = 'I' | 'M3' | 'M4';
export type RotorName = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII' | 'VIII' | 'Beta' | 'Gamma';
export type ReflectorName = 'A' | 'B' | 'C' | 'B_thin' | 'C_thin';

export interface EnigmaSettings extends BrickSettings {
  model: EnigmaModel;
  reflector: ReflectorName;
  rotor4: RotorName; // Greek rotor (M4 only)
  rotor1: RotorName; // Left rotor
  rotor2: RotorName; // Middle rotor
  rotor3: RotorName; // Right rotor
  ring4: string;
  ring1: string;
  ring2: string;
  ring3: string;
  pos4: string;
  pos1: string;
  pos2: string;
  pos3: string;
  plugboard: string;
  foreignChars: 'keep' | 'ignore';
  caseMode: 'maintain' | 'uppercase';
}

interface RotorSpec {
  wiring: string;
  notches: string[];
}

const ROTORS: Record<RotorName, RotorSpec> = {
  I: { wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notches: ['Q'] },
  II: { wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notches: ['E'] },
  III: { wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notches: ['V'] },
  IV: { wiring: 'ESOVPZJAYQUIRHXLNFTGKDCMWB', notches: ['J'] },
  V: { wiring: 'VZBRGITYUPSDNHLXAWMJQOFECK', notches: ['Z'] },
  VI: { wiring: 'JPGVOUMFYQBENHZRDKASXLICTW', notches: ['Z', 'M'] },
  VII: { wiring: 'NZJHGRCXMYSWBOUFAIVLPEKQDT', notches: ['Z', 'M'] },
  VIII: { wiring: 'FKQHTLXOCBJSPDZRAMEWNIUYGV', notches: ['Z', 'M'] },
  Beta: { wiring: 'LEYJVCNIXWPBQMDRTAKZGFUHOS', notches: [] },
  Gamma: { wiring: 'FSOKANUERHMBTIYCWLQPZXVGJD', notches: [] },
};

const REFLECTORS: Record<ReflectorName, string> = {
  A: 'EJMZALYXVBWFCRQUONTSPIKHGD',
  B: 'YRUHQSLDPXNGOKMIEBFZCWVJAT',
  C: 'FVPJIAOYEDRZXWGCTKUQSBNMHL',
  B_thin: 'ENKQAUYWJICOPBLMDXZVFTHRGS',
  C_thin: 'RDOBJNTKVEHMLFCWZAXGYIPSUQ',
};

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function letterOptions() {
  return Array.from({ length: 26 }, (_, i) => {
    const ch = ALPHA[i];
    return { label: `${ch} (${String(i + 1).padStart(2, '0')})`, value: ch };
  });
}

const STANDARD_ROTOR_OPTIONS = [
  { label: 'I', value: 'I' },
  { label: 'II', value: 'II' },
  { label: 'III', value: 'III' },
  { label: 'IV', value: 'IV' },
  { label: 'V', value: 'V' },
  { label: 'VI (M3/M4)', value: 'VI' },
  { label: 'VII (M3/M4)', value: 'VII' },
  { label: 'VIII (M3/M4)', value: 'VIII' },
];

export const enigmaMeta: EncoderMetadata = {
  id: 'enigma-machine',
  name: 'Enigma Machine',
  category: 'Cipher machines',
  description: 'Electro-mechanical rotor cipher with double-stepping, reflectors, and plugboard.',
  explainer:
    'The Enigma machine encrypts each letter through a plugboard, three (or four in M4) rotating wired wheels, a reflector, and back through the rotors and plugboard. Because the signal is reflected, Enigma is reciprocal—encrypting and decrypting use the exact same settings. This implementation models authentic middle-rotor double stepping.',
  invertible: true,
  settingsSchema: [
    {
      key: 'model',
      label: 'Model',
      type: 'segmented',
      defaultValue: 'I',
      options: [
        { label: 'Enigma I', value: 'I' },
        { label: 'M3', value: 'M3' },
        { label: 'M4', value: 'M4' },
      ],
    },
    {
      key: 'reflector',
      label: 'Reflector',
      type: 'select',
      defaultValue: 'B',
      options: [
        { label: 'UKW-A (Enigma I)', value: 'A' },
        { label: 'UKW-B', value: 'B' },
        { label: 'UKW-C', value: 'C' },
        { label: 'UKW-B Thin (M4)', value: 'B_thin' },
        { label: 'UKW-C Thin (M4)', value: 'C_thin' },
      ],
    },
    {
      key: 'rotor4',
      label: '4th Rotor (M4 Greek)',
      type: 'select',
      defaultValue: 'Beta',
      options: [
        { label: 'Beta', value: 'Beta' },
        { label: 'Gamma', value: 'Gamma' },
      ],
    },
    {
      key: 'rotor1',
      label: 'Left Rotor',
      type: 'select',
      defaultValue: 'I',
      options: STANDARD_ROTOR_OPTIONS,
    },
    {
      key: 'rotor2',
      label: 'Middle Rotor',
      type: 'select',
      defaultValue: 'II',
      options: STANDARD_ROTOR_OPTIONS,
    },
    {
      key: 'rotor3',
      label: 'Right Rotor',
      type: 'select',
      defaultValue: 'III',
      options: STANDARD_ROTOR_OPTIONS,
    },
    {
      key: 'pos4',
      label: '4th Start Pos (M4)',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'pos1',
      label: 'Left Start Pos',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'pos2',
      label: 'Middle Start Pos',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'pos3',
      label: 'Right Start Pos',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'ring4',
      label: '4th Ring (M4)',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'ring1',
      label: 'Left Ring',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'ring2',
      label: 'Middle Ring',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'ring3',
      label: 'Right Ring',
      type: 'select',
      defaultValue: 'A',
      options: letterOptions(),
    },
    {
      key: 'plugboard',
      label: 'Plugboard Pairs (max 10)',
      type: 'text',
      defaultValue: '',
      placeholder: 'e.g. AB CD EF',
      monospace: true,
    },
    {
      key: 'foreignChars',
      label: 'Foreign Characters',
      type: 'segmented',
      defaultValue: 'keep',
      options: [
        { label: 'Include as-is', value: 'keep' },
        { label: 'Ignore', value: 'ignore' },
      ],
    },
    {
      key: 'caseMode',
      label: 'Case',
      type: 'segmented',
      defaultValue: 'maintain',
      options: [
        { label: 'Maintain', value: 'maintain' },
        { label: 'Uppercase', value: 'uppercase' },
      ],
    },
  ],
};

function parseLetterIndex(val: string | number | undefined, fallback = 0): number {
  if (typeof val === 'number') {
    if (val >= 1 && val <= 26) return val - 1;
    return ((val % 26) + 26) % 26;
  }
  if (!val) return fallback;
  const trimmed = String(val).trim().toUpperCase();
  if (/^\d+$/.test(trimmed)) {
    const n = Number(trimmed);
    if (n >= 1 && n <= 26) return n - 1;
  }
  const idx = ALPHA.indexOf(trimmed[0]);
  return idx >= 0 ? idx : fallback;
}

function parsePlugboard(raw: string): number[] {
  const map = Array.from({ length: 26 }, (_, i) => i);
  const cleaned = raw.trim().toUpperCase();
  if (!cleaned) return map;

  const pairs = cleaned.split(/[\s,;]+/).filter(Boolean);
  if (pairs.length > 10) {
    throw new Error('Plugboard supports at most 10 pairs.');
  }

  const used = new Set<string>();
  for (const pair of pairs) {
    if (!/^[A-Z]{2}$/.test(pair)) {
      throw new Error(`Invalid plugboard pair "${pair}". Use 2-letter pairs like "AB CD".`);
    }
    const [a, b] = [pair[0], pair[1]];
    if (a === b) {
      throw new Error(`Plugboard cannot connect "${a}" to itself.`);
    }
    if (used.has(a) || used.has(b)) {
      throw new Error(`Duplicate letter in plugboard pair "${pair}".`);
    }
    used.add(a);
    used.add(b);
    const ia = ALPHA.indexOf(a);
    const ib = ALPHA.indexOf(b);
    map[ia] = ib;
    map[ib] = ia;
  }
  return map;
}

function validateModelConfig(settings: EnigmaSettings): {
  reflectorWiring: string;
  rotorNames: RotorName[];
} {
  const model = settings.model || 'I';
  const r1 = settings.rotor1 || 'I';
  const r2 = settings.rotor2 || 'II';
  const r3 = settings.rotor3 || 'III';

  if (model === 'I') {
    const allowed = new Set<RotorName>(['I', 'II', 'III', 'IV', 'V']);
    for (const r of [r1, r2, r3]) {
      if (!allowed.has(r)) {
        throw new Error(`Rotor ${r} is not available on Enigma I (use I–V).`);
      }
    }
    if (!['A', 'B', 'C'].includes(settings.reflector)) {
      throw new Error('Enigma I uses Reflector A, B, or C.');
    }
    return { reflectorWiring: REFLECTORS[settings.reflector], rotorNames: [r1, r2, r3] };
  }

  if (model === 'M3') {
    const allowed = new Set<RotorName>(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']);
    for (const r of [r1, r2, r3]) {
      if (!allowed.has(r)) {
        throw new Error(`Rotor ${r} is not available on Enigma M3 (use I–VIII).`);
      }
    }
    if (!['B', 'C'].includes(settings.reflector)) {
      throw new Error('Enigma M3 uses Reflector B or C.');
    }
    return { reflectorWiring: REFLECTORS[settings.reflector], rotorNames: [r1, r2, r3] };
  }

  // M4
  const r4 = settings.rotor4 || 'Beta';
  if (r4 !== 'Beta' && r4 !== 'Gamma') {
    throw new Error('Enigma M4 4th rotor must be Beta or Gamma.');
  }
  const allowedM4 = new Set<RotorName>(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']);
  for (const r of [r1, r2, r3]) {
    if (!allowedM4.has(r)) {
      throw new Error(`Rotor ${r} is not valid in slots 1–3 of Enigma M4.`);
    }
  }
  if (settings.reflector !== 'B_thin' && settings.reflector !== 'C_thin') {
    throw new Error('Enigma M4 requires Reflector B Thin or C Thin.');
  }
  return { reflectorWiring: REFLECTORS[settings.reflector], rotorNames: [r4, r1, r2, r3] };
}

function forwardRotor(signal: number, wiring: string, pos: number, ring: number): number {
  const shift = pos - ring;
  const entered = (((signal + shift) % 26) + 26) % 26;
  const outChar = wiring.charCodeAt(entered) - 65;
  return (((outChar - shift) % 26) + 26) % 26;
}

function backwardRotor(signal: number, wiring: string, pos: number, ring: number): number {
  const shift = pos - ring;
  const entered = (((signal + shift) % 26) + 26) % 26;
  const targetChar = String.fromCharCode(65 + entered);
  const outIdx = wiring.indexOf(targetChar);
  return (((outIdx - shift) % 26) + 26) % 26;
}

export class EnigmaEncoder extends Encoder<EnigmaSettings> {
  constructor(
    id: string,
    settings?: Partial<EnigmaSettings>,
    direction: BrickDirection = 'encode',
  ) {
    super(id, enigmaMeta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const { reflectorWiring, rotorNames } = validateModelConfig(this.settings);
    const plugboard = parsePlugboard(this.settings.plugboard || '');

    const isM4 = this.settings.model === 'M4';
    const positions = isM4
      ? [
          parseLetterIndex(this.settings.pos4),
          parseLetterIndex(this.settings.pos1),
          parseLetterIndex(this.settings.pos2),
          parseLetterIndex(this.settings.pos3),
        ]
      : [
          parseLetterIndex(this.settings.pos1),
          parseLetterIndex(this.settings.pos2),
          parseLetterIndex(this.settings.pos3),
        ];

    const rings = isM4
      ? [
          parseLetterIndex(this.settings.ring4),
          parseLetterIndex(this.settings.ring1),
          parseLetterIndex(this.settings.ring2),
          parseLetterIndex(this.settings.ring3),
        ]
      : [
          parseLetterIndex(this.settings.ring1),
          parseLetterIndex(this.settings.ring2),
          parseLetterIndex(this.settings.ring3),
        ];

    const leftIdx = isM4 ? 1 : 0;
    const midIdx = isM4 ? 2 : 1;
    const rightIdx = isM4 ? 3 : 2;

    const input = chain.getString();
    let out = '';

    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      const upper = ch.toUpperCase();
      const charIdx = ALPHA.indexOf(upper);

      if (charIdx === -1) {
        if (this.settings.foreignChars !== 'ignore') {
          out += ch;
        }
        continue;
      }

      // Authentic Enigma stepping with middle-rotor double-stepping
      const rightAtNotch = ROTORS[rotorNames[rightIdx]].notches.includes(ALPHA[positions[rightIdx]]);
      const midAtNotch = ROTORS[rotorNames[midIdx]].notches.includes(ALPHA[positions[midIdx]]);

      if (midAtNotch) {
        positions[leftIdx] = (positions[leftIdx] + 1) % 26;
        positions[midIdx] = (positions[midIdx] + 1) % 26;
      } else if (rightAtNotch) {
        positions[midIdx] = (positions[midIdx] + 1) % 26;
      }
      positions[rightIdx] = (positions[rightIdx] + 1) % 26;

      // Signal path: plugboard -> right..left -> reflector -> left..right -> plugboard
      let signal = plugboard[charIdx];
      for (let r = rotorNames.length - 1; r >= 0; r--) {
        signal = forwardRotor(signal, ROTORS[rotorNames[r]].wiring, positions[r], rings[r]);
      }
      signal = reflectorWiring.charCodeAt(signal) - 65;
      for (let r = 0; r < rotorNames.length; r++) {
        signal = backwardRotor(signal, ROTORS[rotorNames[r]].wiring, positions[r], rings[r]);
      }
      signal = plugboard[signal];

      const outUpper = ALPHA[signal];
      const isLower = ch >= 'a' && ch <= 'z';
      out += this.settings.caseMode === 'maintain' && isLower ? outUpper.toLowerCase() : outUpper;
    }

    this.lastExecutionMeta = {
      telemetry: {
        rotorPositions: positions.map((p) => ALPHA[p]).join(' '),
      },
    };

    return Chain.fromString(out);
  }

  decode(chain: Chain): Chain {
    // Enigma is reciprocal.
    return this.encode(chain);
  }
}

registerEncoder({
  ...enigmaMeta,
  factory: (id, settings, direction) =>
    new EnigmaEncoder(id, settings as Partial<EnigmaSettings>, direction),
});
