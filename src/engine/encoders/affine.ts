import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';

export interface AffineSettings extends BrickSettings {
  a: number;
  b: number;
}

const VALID_A = [1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25];

export const affineMeta: EncoderMetadata = {
  id: 'affine-cipher',
  name: 'Affine Cipher',
  category: 'Simple substitution',
  description: 'Monoalphabetic substitution E(x) = (a·x + b) mod 26.',
  explainer:
    'The Affine cipher maps each letter x (0–25) using the linear function E(x) = (a·x + b) mod 26. For decryption to be possible, a must be coprime with 26 so its modular multiplicative inverse exists. Preserves letter case and non-alphabetic characters.',
  invertible: true,
  settingsSchema: [
    {
      key: 'a',
      label: 'Multiplier (a)',
      type: 'select',
      defaultValue: 5,
      options: VALID_A.map((v) => ({ label: String(v), value: v })),
    },
    {
      key: 'b',
      label: 'Shift (b)',
      type: 'number',
      defaultValue: 8,
      min: 0,
      max: 25,
      step: 1,
    },
  ],
};

function modInverse(a: number, m: number): number {
  const norm = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) {
    if ((norm * x) % m === 1) return x;
  }
  throw new Error(`Value a=${a} is not coprime with ${m}.`);
}

function validateParams(settings: AffineSettings): { a: number; b: number } {
  const a = Number(settings.a);
  const b = Number(settings.b);
  if (!Number.isInteger(a) || !VALID_A.includes(a)) {
    throw new Error(`Multiplier "a" must be coprime with 26 (${VALID_A.join(', ')}).`);
  }
  if (!Number.isInteger(b) || b < 0 || b > 25) {
    throw new Error('Shift "b" must be an integer between 0 and 25.');
  }
  return { a, b };
}

export class AffineEncoder extends Encoder<AffineSettings> {
  constructor(
    id: string,
    settings?: Partial<AffineSettings>,
    direction: BrickDirection = 'encode',
  ) {
    super(id, affineMeta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const { a, b } = validateParams(this.settings);
    const input = chain.getString();
    let out = '';
    for (let i = 0; i < input.length; i++) {
      const code = input.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        const x = code - 65;
        out += String.fromCharCode(65 + ((a * x + b) % 26));
      } else if (code >= 97 && code <= 122) {
        const x = code - 97;
        out += String.fromCharCode(97 + ((a * x + b) % 26));
      } else {
        out += input[i];
      }
    }
    return Chain.fromString(out);
  }

  decode(chain: Chain): Chain {
    const { a, b } = validateParams(this.settings);
    const aInv = modInverse(a, 26);
    const input = chain.getString();
    let out = '';
    for (let i = 0; i < input.length; i++) {
      const code = input.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        const y = code - 65;
        const x = (((aInv * (y - b)) % 26) + 26) % 26;
        out += String.fromCharCode(65 + x);
      } else if (code >= 97 && code <= 122) {
        const y = code - 97;
        const x = (((aInv * (y - b)) % 26) + 26) % 26;
        out += String.fromCharCode(97 + x);
      } else {
        out += input[i];
      }
    }
    return Chain.fromString(out);
  }
}

registerEncoder({
  ...affineMeta,
  factory: (id, settings, direction) =>
    new AffineEncoder(id, settings as Partial<AffineSettings>, direction),
});
