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
  keywords?: string;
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
    title: 'ROT 13 Encoder & Decoder — Free Online Rot13 Translator | rot-13.com',
    metaDescription:
      'Encode and decode ROT 13 instantly with our free online rot13 translator. Supports rot13 encoding decoding, rot13 cipher, rot13 online encoder, and rot13 online decoder — runs 100% client-side in your browser.',
    keywords:
      'rot 13, rot13, rot13 translator, rot13 encoding decoding, rot13 cipher, rot13 online decoder, rot13 online encoder, rot13 encode decode, rot13 online, caesar cipher, letter substitution cipher',
    h1: 'ROT 13 Encoder & Decoder — Free Online Rot13 Translator',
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
    title: 'Enigma Machine Simulator (I, M3, M4) — Online Encoder & Decoder | rot-13.com',
    metaDescription:
      'Encode and decode with the Enigma machine online. Authentic Enigma I, M3, and M4 simulator supporting enigma machine encoding decoding, enigma machine cipher, enigma machine online encoder, and enigma machine online decoder — runs 100% client-side.',
    keywords:
      'enigma machine, enigma machine encoding decoding, enigma machine cipher, enigma machine online decoder, enigma machine online encoder, enigma machine simulator, enigma encode decode, enigma i m3 m4, rotor cipher, cipher machine',
    h1: 'Enigma Machine — Online Encoder & Decoder',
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
    title: 'Affine Cipher Encoder & Decoder — Free Online Ax+B Mod 26 Tool | rot-13.com',
    metaDescription:
      'Free online affine cipher encoder and decoder. Encrypt and decrypt with E(x) = (ax + b) mod 26, automatic modular inverse decoding, and coprime multiplier validation — runs 100% client-side.',
    keywords:
      'affine cipher, affine cipher decoder encoder, affine cipher inverse ax+b mod m inverse formula, affine cipher encode decode, affine cipher online, modular inverse formula, monoalphabetic substitution cipher',
    h1: 'Affine Cipher Encoder & Decoder — Free Online Ax+B Mod 26 Tool',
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
    title: 'Bifid Cipher Encoder & Decoder — Free Online Bifid Cipher Tool | rot-13.com',
    metaDescription:
      'Encode and decode with the Bifid cipher online. Free bifid cipher encoder and bifid cipher decoder supporting bifid cipher encryption and bifid cipher decryption, custom keywords, period grouping, and a 5×5 Polybius square — runs 100% client-side.',
    keywords:
      'bifid cipher, bifid cipher decoder, bifid cipher encoder, bifid cipher decryption, bifid cipher encryption, bifid cipher encode decode, bifid cipher online, bifid cipher tool, bifid cipher Polybius square, Delastelle cipher, classical cipher encode decode, fractionation cipher',
    h1: 'Bifid Cipher Encoder & Decoder — Free Online Bifid Cipher Tool',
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
      settingsNote: 'Default 5×5 square (I/J merged) · Period 5',
    },
  },
  {
    slug: 'bacon-cipher',
    name: "Bacon's Cipher",
    category: 'Simple substitution',
    tintClass: 'bg-[#9ab6c8]',
    title: 'Bacon Cipher Encoder & Decoder — Free Online Bacon Cipher Translator | rot-13.com',
    metaDescription:
      'Encode and decode text with the Bacon cipher online. Free bacon cipher encoder, bacon cipher decoder, and bacon cipher translator supporting 24-letter and 26-letter variants, A/B and 0/1 symbols — runs 100% client-side in your browser.',
    keywords:
      'bacon cipher, bacon cipher decoder, bacon cipher encoder, bacon cipher translator, bacon cipher encryptor, bacon cipher decryptor, bacon cipher encode decode, bacon cipher online, francis bacon cipher, bacon biliteral cipher, steganography cipher, 5-bit binary cipher',
    h1: 'Bacon Cipher Encoder & Decoder — Free Online Bacon Cipher Translator',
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
        'A steganographic substitution cipher that encodes each letter into a 5-character binary code using two distinct symbols (A/B or 0/1). Also known as the Francis Bacon cipher or Bacon biliteral cipher.',
      history:
        'Created by Sir Francis Bacon in 1605, originally designed to hide secret messages inside normal printed text by varying between two typefaces — an early form of steganography.',
      howItWorks:
        'Each letter maps to its 5-bit index (0–25 in the 26-letter variant, or 0–23 with I=J and U=V in the classic 24-letter variant). Decoding ignores whitespace and maps each 5-symbol group back to a letter.',
      securityNote:
        "Bacon's cipher is an encoding rather than a keyed cipher—anyone who knows the symbol mapping can decode it immediately. Use for puzzles and education, not for securing sensitive data.",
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
    title: 'RC4 Cipher Encoder & Decoder — Free Online RC4 Translator | rot-13.com',
    metaDescription:
      'Encrypt and decrypt with the RC4 stream cipher online. Free RC4 cipher encoder, RC4 cipher decoder, and RC4 cipher translator supporting Text, Hex, and Base64 keys, RC4-dropN, and Hex/Base64 output — runs 100% client-side in your browser.',
    keywords:
      'rc4 cipher, rc4 cipher decoder, rc4 cipher encoder, rc4 cipher translator, rc4 cipher encryptor, rc4 cipher decryptor, rc4 encryption, rc4 encryption decryption, rc4 stream cipher, rc4 online encoder, rc4 online decoder, rc4 dropn, rivest cipher 4, symmetric stream cipher',
    h1: 'RC4 Cipher Encoder & Decoder — Free Online RC4 Translator',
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
        'RC4 (Rivest Cipher 4) is a byte-oriented symmetric stream cipher that XORs plaintext bytes with a pseudorandom keystream generated from a key.',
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
