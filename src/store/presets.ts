import type { BrickDirection, BrickSettings } from '../engine/Brick';
import type { ViewerFormat } from '../engine/Viewer';

export interface PresetBrickConfig {
  type: string;
  direction?: BrickDirection;
  settings?: Partial<BrickSettings>;
}

export interface ToolPreset {
  slug: string;
  name: string;
  category: string;
  tintClass: string;
  title: string;
  metaDescription: string;
  h1: string;
  defaultInput: string;
  defaultOutputFormat: ViewerFormat;
  bricks: PresetBrickConfig[];
  explainer: {
    whatItIs: string;
    history: string;
    howItWorks: string;
    securityNote: string;
  };
  workedExample: {
    input: string;
    output: string;
    settingsNote: string;
  };
}

export const TOOL_PRESETS: ToolPreset[] = [
  {
    slug: 'rot13',
    name: 'ROT13',
    category: 'Simple substitution',
    tintClass: 'bg-[#c0d4a7]',
    title: 'ROT13 Encoder & Decoder — Online Pipe Tool | ROT 13',
    metaDescription:
      'Encode and decode ROT13, ROT5, ROT18, and ROT47 instantly in your browser. Chain multiple ciphers with live bidirectional propagation.',
    h1: 'ROT13 Cipher',
    defaultInput: 'Hello, World!',
    defaultOutputFormat: 'text',
    bricks: [{ type: 'rot13', direction: 'encode', settings: { variant: 'rot13' } }],
    explainer: {
      whatItIs:
        'ROT13 ("rotate by 13 places") is a letter substitution cipher that replaces each Latin letter with the letter 13 positions after it in the alphabet.',
      history:
        'Popularized on Usenet newsgroups in the early 1980s (notably net.jokes), ROT13 was used to hide punchlines, puzzle solutions, and spoilers from casual reading.',
      howItWorks:
        'Because the English alphabet has 26 letters, rotating by 13 is its own inverse: applying ROT13 twice returns the original text. Non-alphabetic characters and letter case are preserved.',
      securityNote:
        'ROT13 provides zero cryptographic security. It is purely an obfuscation mechanism for spoilers, puzzles, and educational pipelines.',
    },
    workedExample: {
      input: 'Hello, World!',
      output: 'Uryyb, Jbeyq!',
      settingsNote: 'Variant: ROT13 (Letters A–Z)',
    },
  },
  {
    slug: 'enigma-machine',
    name: 'Enigma Machine',
    category: 'Cipher machines',
    tintClass: 'bg-[#d77a7a]',
    title: 'Enigma Machine Simulator (I, M3, M4) — Online Pipe | ROT 13',
    metaDescription:
      'Authentic browser-based Enigma I, M3, and M4 simulator with double-stepping rotors, ring settings, reflectors, and plugboard.',
    h1: 'Enigma Machine Simulator',
    defaultInput: 'AAAAA',
    defaultOutputFormat: 'text',
    bricks: [
      {
        type: 'enigma-machine',
        direction: 'encode',
        settings: {
          model: 'I',
          rotor1: 'I',
          rotor2: 'II',
          rotor3: 'III',
          reflector: 'B',
          pos1: 'A',
          pos2: 'A',
          pos3: 'A',
          ring1: 'A',
          ring2: 'A',
          ring3: 'A',
          plugboard: '',
          foreignChars: 'keep',
          caseMode: 'maintain',
        },
      },
    ],
    explainer: {
      whatItIs:
        'An electro-mechanical rotor cipher machine that scrambles letters through a plugboard, rotating wired wheels, and a reflector.',
      history:
        'Patented by Arthur Scherbius in 1918 and famously broken by Polish and British cryptanalysts (Marian Rejewski, Alan Turing, and Bletchley Park) during World War II.',
      howItWorks:
        'Each keypress steps the right-hand rotor (triggering middle-rotor turnover and authentic double-stepping), routes current through the plugboard, rotors, reflector, and back. Because of the reflector, encryption and decryption are identical.',
      securityNote:
        'Historically broken due to the reflector never mapping a letter to itself and key-reuse patterns. Use for historical study and puzzles.',
    },
    workedExample: {
      input: 'AAAAA',
      output: 'BDZGO',
      settingsNote: 'Enigma I · Rotors I-II-III · Reflector B · Rings AAA · Positions AAA',
    },
  },
  {
    slug: 'affine-cipher',
    name: 'Affine Cipher',
    category: 'Simple substitution',
    tintClass: 'bg-[#e6915d]',
    title: 'Affine Cipher Encoder & Decoder — Online Pipe | ROT 13',
    metaDescription:
      'Encrypt and decrypt with the Affine cipher E(x) = (ax + b) mod 26. Automatic modular inverse decoding and coprime multiplier validation.',
    h1: 'Affine Cipher',
    defaultInput: 'AFFINE CIPHER',
    defaultOutputFormat: 'text',
    bricks: [{ type: 'affine-cipher', direction: 'encode', settings: { a: 5, b: 8 } }],
    explainer: {
      whatItIs:
        'A monoalphabetic substitution cipher that maps each letter x (0–25) via the linear modular formula E(x) = (a·x + b) mod 26.',
      history:
        'The Affine cipher generalizes both the Caesar cipher (when a = 1) and the Atbash cipher (when a = 25, b = 25).',
      howItWorks:
        'To ensure decryption is unique, multiplier a must be coprime with 26 (1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25). Decryption multiplies by the modular inverse of a.',
      securityNote:
        'With only 12 × 26 = 312 possible keys, the Affine cipher is easily broken by brute force or frequency analysis.',
    },
    workedExample: {
      input: 'AFFINE CIPHER',
      output: 'IHHWVC SWFRCP',
      settingsNote: 'Multiplier a = 5, Shift b = 8',
    },
  },
  {
    slug: 'bifid-cipher',
    name: 'Bifid Cipher',
    category: 'Polybius square',
    tintClass: 'bg-[#b3bd95]',
    title: 'Bifid Cipher Encoder & Decoder — Online Pipe | ROT 13',
    metaDescription:
      'Encode and decode with the Bifid Polybius square cipher. Supports custom keywords, period grouping, and configurable alphabets.',
    h1: 'Bifid Cipher',
    defaultInput: 'FLEE AT ONCE',
    defaultOutputFormat: 'text',
    bricks: [
      {
        type: 'bifid-cipher',
        direction: 'encode',
        settings: { keyword: '', period: 5, nonLetters: 'keep' },
      },
    ],
    explainer: {
      whatItIs:
        'A fractionating transposition-and-substitution cipher that turns letters into 5×5 Polybius square coordinates and interleaves rows and columns.',
      history:
        'Invented around 1901 by French cryptographer Félix Delastelle, who also designed the Trifid and Four-square ciphers.',
      howItWorks:
        'Each letter is replaced by its (row, col) pair. Within each Period block, all row numbers are written followed by all column numbers, then paired back into new coordinates.',
      securityNote:
        'Fractionation diffuses single-letter frequencies, making Bifid stronger than simple substitution, though still vulnerable to modern cryptanalysis.',
    },
    workedExample: {
      input: 'FLEE',
      output: 'HAAZ',
      settingsNote: 'Default 5×5 square (I/J merged) · Period 0',
    },
  },
  {
    slug: 'bacon-cipher',
    name: "Bacon's Cipher",
    category: 'Simple substitution',
    tintClass: 'bg-[#9ab6c8]',
    title: "Bacon's Cipher Encoder & Decoder — Online Pipe | ROT 13",
    metaDescription:
      "Convert text to and from Francis Bacon's 5-bit binary cipher (24-letter and 26-letter variants, A/B or 0/1 symbols).",
    h1: "Bacon's Cipher",
    defaultInput: 'BACON',
    defaultOutputFormat: 'text',
    bricks: [
      {
        type: 'bacon-cipher',
        direction: 'encode',
        settings: { variant: '26', symbolMode: 'AB' },
      },
    ],
    explainer: {
      whatItIs:
        'A steganographic substitution cipher that encodes each letter into a 5-character binary code using two distinct symbols (A/B or 0/1).',
      history:
        'Created by Sir Francis Bacon in 1605, originally designed to hide secret messages inside normal printed text by varying between two typefaces.',
      howItWorks:
        'Each letter maps to its 5-bit index (0–25 in the 26-letter variant, or 0–23 with I=J and U=V in the classic 24-letter variant). Decoding ignores whitespace.',
      securityNote:
        "Bacon's cipher is an encoding rather than a keyed cipher—anyone who knows the symbol mapping can decode it immediately.",
    },
    workedExample: {
      input: 'AB',
      output: 'AAAAA AAAAB',
      settingsNote: '26-letter variant · Symbols A / B',
    },
  },
  {
    slug: 'rc4',
    name: 'RC4 Stream Cipher',
    category: 'Modern cryptography',
    tintClass: 'bg-[#8c9ae0]',
    title: 'RC4 Stream Cipher (Encrypt & Decrypt) — Online Pipe | ROT 13',
    metaDescription:
      'Interactive RC4 and RC4-dropN stream cipher tool with Text, Hex, and Base64 keys. Runs locally in your browser.',
    h1: 'RC4 Stream Cipher',
    defaultInput: 'Plaintext',
    defaultOutputFormat: 'hex',
    bricks: [
      {
        type: 'rc4',
        direction: 'encode',
        settings: { key: 'Key', keyFormat: 'text', drop: 0 },
      },
    ],
    explainer: {
      whatItIs:
        'RC4 (Rivest Cipher 4) is a byte-oriented symmetric stream cipher that XORs plaintext bytes with a pseudorandom keystream.',
      history:
        'Designed by Ron Rivest in 1987 for RSA Security and widely used in WEP, early SSL/TLS, and PDF encryption before weaknesses were discovered.',
      howItWorks:
        'The Key-Scheduling Algorithm (KSA) initializes a 256-byte permutation from a 1–256 byte key, and the PRGA outputs keystream bytes XORed with the input. RC4-dropN discards the initial N keystream bytes.',
      securityNote:
        'RC4 is cryptographically broken (biased initial keystream bytes, Fluhrer–Mantin–Shamir attacks) and prohibited in modern TLS. Use for learning only.',
    },
    workedExample: {
      input: 'Plaintext',
      output: 'BB F3 16 E8 D9 40 AF 0A D3',
      settingsNote: 'Key: "Key" (Text) · Drop: 0 · Output: Hex',
    },
  },
];

export interface ResolvedRoutePreset {
  preset: ToolPreset;
  directionOverride?: BrickDirection;
  routeSlug: string;
}

export function resolvePresetBySlug(slug: string): ResolvedRoutePreset | undefined {
  for (const preset of TOOL_PRESETS) {
    if (slug === preset.slug) {
      return { preset, routeSlug: slug };
    }
    if (slug === `${preset.slug}-encoder`) {
      return { preset, directionOverride: 'encode', routeSlug: slug };
    }
    if (slug === `${preset.slug}-decoder`) {
      return { preset, directionOverride: 'decode', routeSlug: slug };
    }
  }
  return undefined;
}
