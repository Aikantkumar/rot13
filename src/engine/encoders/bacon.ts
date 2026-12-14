import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';

export interface BaconSettings extends BrickSettings {
  variant: '24' | '26';
  symbolMode: 'AB' | '01';
}

const ALPHA_26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// 24-letter Baconian: I=J (index 8), U=V (index 19)
const BACON_24_INDEX: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  E: 4,
  F: 5,
  G: 6,
  H: 7,
  I: 8,
  J: 8,
  K: 9,
  L: 10,
  M: 11,
  N: 12,
  O: 13,
  P: 14,
  Q: 15,
  R: 16,
  S: 17,
  T: 18,
  U: 19,
  V: 19,
  W: 20,
  X: 21,
  Y: 22,
  Z: 23,
};

const BACON_24_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'W', 'X', 'Y', 'Z',
];

export const baconMeta: EncoderMetadata = {
  id: 'bacon-cipher',
  name: "Bacon's Cipher",
  category: 'Simple substitution',
  description: 'Encodes each letter into a 5-character binary code using two symbols.',
  explainer:
    "Devised by Francis Bacon in 1605, Bacon's cipher represents each letter as a 5-bit binary sequence using two distinct symbols (traditionally A and B, or 0 and 1). Supports both the classic 24-letter alphabet (I=J, U=V) and the modern 26-letter variant.",
  invertible: true,
  settingsSchema: [
    {
      key: 'variant',
      label: 'Alphabet Variant',
      type: 'segmented',
      defaultValue: '26',
      options: [
        { label: '26-letter', value: '26' },
        { label: '24-letter (I=J, U=V)', value: '24' },
      ],
    },
    {
      key: 'symbolMode',
      label: 'Symbols (A / B)',
      type: 'segmented',
      defaultValue: 'AB',
      options: [
        { label: 'A / B', value: 'AB' },
        { label: '0 / 1', value: '01' },
      ],
    },
  ],
};

function toCode(index: number, symA: string, symB: string): string {
  let out = '';
  for (let bit = 4; bit >= 0; bit--) {
    out += (index >> bit) & 1 ? symB : symA;
  }
  return out;
}

export class BaconEncoder extends Encoder<BaconSettings> {
  constructor(
    id: string,
    settings?: Partial<BaconSettings>,
    direction: BrickDirection = 'encode',
  ) {
    super(id, baconMeta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const variant = this.settings.variant || '26';
    const [symA, symB] = this.settings.symbolMode === '01' ? ['0', '1'] : ['A', 'B'];
    const input = chain.getString().toUpperCase();
    const groups: string[] = [];

    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (variant === '24') {
        if (ch in BACON_24_INDEX) {
          groups.push(toCode(BACON_24_INDEX[ch], symA, symB));
        }
      } else {
        const idx = ALPHA_26.indexOf(ch);
        if (idx !== -1) {
          groups.push(toCode(idx, symA, symB));
        }
      }
    }

    return Chain.fromString(groups.join(' '));
  }

  decode(chain: Chain): Chain {
    const variant = this.settings.variant || '26';
    const [symA, symB] = this.settings.symbolMode === '01' ? ['0', '1'] : ['A', 'B'];
    const raw = chain.getString().toUpperCase().replace(/\s+/g, '');
    if (raw.length === 0) return Chain.fromString('');

    if (raw.length % 5 !== 0) {
      throw new Error(`Bacon's cipher input must be a multiple of 5 symbols (got ${raw.length}).`);
    }

    let out = '';
    for (let i = 0; i < raw.length; i += 5) {
      let val = 0;
      for (let j = 0; j < 5; j++) {
        const ch = raw[i + j];
        if (ch === symA) {
          val = val << 1;
        } else if (ch === symB) {
          val = (val << 1) | 1;
        } else {
          throw new Error(
            `Unexpected symbol "${ch}" at position ${i + j + 1}. Expected "${symA}" or "${symB}".`,
          );
        }
      }

      if (variant === '24') {
        if (val >= BACON_24_LETTERS.length) {
          throw new Error(`Code "${raw.slice(i, i + 5)}" is out of range for 24-letter Bacon cipher.`);
        }
        out += BACON_24_LETTERS[val];
      } else {
        if (val >= ALPHA_26.length) {
          throw new Error(`Code "${raw.slice(i, i + 5)}" is out of range for 26-letter Bacon cipher.`);
        }
        out += ALPHA_26[val];
      }
    }

    return Chain.fromString(out);
  }
}

registerEncoder({
  ...baconMeta,
  factory: (id, settings, direction) =>
    new BaconEncoder(id, settings as Partial<BaconSettings>, direction),
});
