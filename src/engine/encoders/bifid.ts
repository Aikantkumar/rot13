import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';

export interface BifidSettings extends BrickSettings {
  keyword: string;
  period: number;
  alphabet: string;
  nonLetters: 'keep' | 'ignore';
}

const DEFAULT_ALPHABET = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';

export const bifidMeta: EncoderMetadata = {
  id: 'bifid-cipher',
  name: 'Bifid Cipher',
  category: 'Polybius square',
  description: 'Fractionating Polybius square cipher that splits and recombines coordinates.',
  explainer:
    'Invented by Félix Delastelle around 1901, the Bifid cipher converts each letter into its (row, column) coordinates on a 5×5 Polybius square (with I and J merged), writes all rows followed by all columns in blocks of length Period, and reads pairs back as ciphertext letters.',
  invertible: true,
  settingsSchema: [
    {
      key: 'keyword',
      label: 'Keyword',
      type: 'text',
      defaultValue: '',
      placeholder: 'Optional keyword (e.g. CIPHER)',
      monospace: true,
    },
    {
      key: 'period',
      label: 'Period (0 = whole message)',
      type: 'number',
      defaultValue: 5,
      min: 0,
      max: 100,
      step: 1,
    },
    {
      key: 'alphabet',
      label: 'Polybius Alphabet (25 chars)',
      type: 'text',
      defaultValue: DEFAULT_ALPHABET,
      monospace: true,
    },
    {
      key: 'nonLetters',
      label: 'Non-Letters',
      type: 'segmented',
      defaultValue: 'keep',
      options: [
        { label: 'Keep in place', value: 'keep' },
        { label: 'Ignore', value: 'ignore' },
      ],
    },
  ],
};

function buildPolybiusSquare(keyword: string, alphabetRaw: string): {
  grid: string[];
  coordMap: Map<string, [number, number]>;
} {
  const baseSource = (alphabetRaw || DEFAULT_ALPHABET).toUpperCase().replace(/J/g, 'I');
  const seenBase = new Set<string>();
  const baseChars: string[] = [];
  for (const ch of baseSource) {
    if (/[A-Z]/.test(ch) && !seenBase.has(ch)) {
      seenBase.add(ch);
      baseChars.push(ch);
    }
  }
  if (baseChars.length !== 25) {
    throw new Error(
      `Polybius alphabet must contain 25 unique letters (got ${baseChars.length} after merging I/J).`,
    );
  }

  const keyUpper = (keyword || '').toUpperCase().replace(/J/g, 'I');
  const grid: string[] = [];
  const used = new Set<string>();

  for (const ch of keyUpper) {
    if (seenBase.has(ch) && !used.has(ch)) {
      used.add(ch);
      grid.push(ch);
    }
  }
  for (const ch of baseChars) {
    if (!used.has(ch)) {
      used.add(ch);
      grid.push(ch);
    }
  }

  const coordMap = new Map<string, [number, number]>();
  for (let i = 0; i < 25; i++) {
    coordMap.set(grid[i], [Math.floor(i / 5), i % 5]);
  }
  return { grid, coordMap };
}

function extractLetters(input: string, coordMap: Map<string, [number, number]>): {
  letters: Array<{ ch: string; isLower: boolean; index: number }>;
  rawChars: string[];
} {
  const rawChars = Array.from(input);
  const letters: Array<{ ch: string; isLower: boolean; index: number }> = [];
  for (let i = 0; i < rawChars.length; i++) {
    const c = rawChars[i];
    const upper = c.toUpperCase() === 'J' ? 'I' : c.toUpperCase();
    if (coordMap.has(upper)) {
      letters.push({
        ch: upper,
        isLower: c >= 'a' && c <= 'z',
        index: i,
      });
    }
  }
  return { letters, rawChars };
}

export class BifidEncoder extends Encoder<BifidSettings> {
  constructor(
    id: string,
    settings?: Partial<BifidSettings>,
    direction: BrickDirection = 'encode',
  ) {
    super(id, bifidMeta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const period = Number(this.settings.period ?? 0);
    if (!Number.isInteger(period) || period < 0) {
      throw new Error('Period must be a non-negative integer (0 = whole message).');
    }
    const { grid, coordMap } = buildPolybiusSquare(
      this.settings.keyword || '',
      this.settings.alphabet || DEFAULT_ALPHABET,
    );

    const { letters, rawChars } = extractLetters(chain.getString(), coordMap);
    if (letters.length === 0) {
      return this.settings.nonLetters === 'ignore' ? Chain.fromString('') : Chain.fromString(chain.getString());
    }

    const blockSize = period === 0 ? letters.length : period;
    const outLetters: string[] = [];

    for (let start = 0; start < letters.length; start += blockSize) {
      const chunk = letters.slice(start, start + blockSize);
      const rows: number[] = [];
      const cols: number[] = [];
      for (const item of chunk) {
        const [r, c] = coordMap.get(item.ch)!;
        rows.push(r);
        cols.push(c);
      }
      const combined = [...rows, ...cols];
      for (let i = 0; i < combined.length; i += 2) {
        const r = combined[i];
        const c = combined[i + 1];
        outLetters.push(grid[r * 5 + c]);
      }
    }

    if (this.settings.nonLetters === 'ignore') {
      return Chain.fromString(
        outLetters
          .map((ch, idx) => (letters[idx].isLower ? ch.toLowerCase() : ch))
          .join(''),
      );
    }

    const result = [...rawChars];
    for (let i = 0; i < letters.length; i++) {
      const ch = outLetters[i];
      result[letters[i].index] = letters[i].isLower ? ch.toLowerCase() : ch;
    }
    return Chain.fromString(result.join(''));
  }

  decode(chain: Chain): Chain {
    const period = Number(this.settings.period ?? 0);
    if (!Number.isInteger(period) || period < 0) {
      throw new Error('Period must be a non-negative integer (0 = whole message).');
    }
    const { grid, coordMap } = buildPolybiusSquare(
      this.settings.keyword || '',
      this.settings.alphabet || DEFAULT_ALPHABET,
    );

    const { letters, rawChars } = extractLetters(chain.getString(), coordMap);
    if (letters.length === 0) {
      return this.settings.nonLetters === 'ignore' ? Chain.fromString('') : Chain.fromString(chain.getString());
    }

    const blockSize = period === 0 ? letters.length : period;
    const outLetters: string[] = [];

    for (let start = 0; start < letters.length; start += blockSize) {
      const chunk = letters.slice(start, start + blockSize);
      const combined: number[] = [];
      for (const item of chunk) {
        const [r, c] = coordMap.get(item.ch)!;
        combined.push(r, c);
      }
      const half = chunk.length;
      for (let i = 0; i < half; i++) {
        const r = combined[i];
        const c = combined[i + half];
        outLetters.push(grid[r * 5 + c]);
      }
    }

    if (this.settings.nonLetters === 'ignore') {
      return Chain.fromString(
        outLetters
          .map((ch, idx) => (letters[idx].isLower ? ch.toLowerCase() : ch))
          .join(''),
      );
    }

    const result = [...rawChars];
    for (let i = 0; i < letters.length; i++) {
      const ch = outLetters[i];
      result[letters[i].index] = letters[i].isLower ? ch.toLowerCase() : ch;
    }
    return Chain.fromString(result.join(''));
  }
}

registerEncoder({
  ...bifidMeta,
  factory: (id, settings, direction) =>
    new BifidEncoder(id, settings as Partial<BifidSettings>, direction),
});
