import { describe, expect, it } from 'vitest';
import { Chain } from '../Chain';
import { AffineEncoder } from '../encoders/affine';
import { BaconEncoder } from '../encoders/bacon';
import { BifidEncoder } from '../encoders/bifid';
import { EnigmaEncoder } from '../encoders/enigma';
import { TextToBase64Encoder, TextToHexEncoder } from '../encoders/helpers';
import { Rc4Encoder } from '../encoders/rc4';
import { Rot13Encoder } from '../encoders/rot13';

function toHex(chain: Chain): string {
  return Array.from(chain.getBytes(), (b) => b.toString(16).padStart(2, '0').toUpperCase()).join('');
}

// Deterministic PRNG for property tests
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

describe('ROT13 encoder', () => {
  it('matches known test vector ROT13("Hello, World!") = "Uryyb, Jbeyq!"', () => {
    const enc = new Rot13Encoder('r1', { variant: 'rot13' });
    expect(enc.encode(Chain.fromString('Hello, World!')).getString()).toBe('Uryyb, Jbeyq!');
    expect(enc.decode(Chain.fromString('Uryyb, Jbeyq!')).getString()).toBe('Hello, World!');
  });

  it('supports ROT5, ROT18, and ROT47 round-trips', () => {
    const sample = 'Test 12345 !@# xyz';
    for (const variant of ['rot13', 'rot5', 'rot18', 'rot47'] as const) {
      const enc = new Rot13Encoder('r', { variant });
      const out = enc.encode(Chain.fromString(sample));
      expect(enc.decode(out).getString()).toBe(sample);
    }
  });
});

describe('Affine cipher', () => {
  it('matches known test vector a=5, b=8: "AFFINE CIPHER" -> "IHHWVC SWFRCP"', () => {
    const enc = new AffineEncoder('a1', { a: 5, b: 8 });
    const cipher = enc.encode(Chain.fromString('AFFINE CIPHER')).getString();
    expect(cipher).toBe('IHHWVC SWFRCP');
    expect(enc.decode(Chain.fromString(cipher)).getString()).toBe('AFFINE CIPHER');
  });

  it('round-trips across all valid multipliers and random inputs', () => {
    const validA = [1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25];
    const rand = makeRng(42);
    for (const a of validA) {
      const b = Math.floor(rand() * 26);
      const enc = new AffineEncoder('a', { a, b });
      const input = 'Mixed Case, 123 & Punctuation!';
      const out = enc.encode(Chain.fromString(input));
      expect(enc.decode(out).getString()).toBe(input);
    }
  });
});

describe('RC4 cipher', () => {
  it('matches known test vector key="Key", plaintext="Plaintext" -> BBF316E8D940AF0AD3', () => {
    const enc = new Rc4Encoder('rc4-1', { key: 'Key', keyFormat: 'text', drop: 0 });
    const out = enc.encode(Chain.fromString('Plaintext'));
    expect(toHex(out)).toBe('BBF316E8D940AF0AD3');
    expect(enc.decode(out).getString()).toBe('Plaintext');
  });

  it('matches known test vector key="Wiki", plaintext="pedia" -> 1021BF0420', () => {
    const enc = new Rc4Encoder('rc4-2', { key: 'Wiki', keyFormat: 'text', drop: 0 });
    const out = enc.encode(Chain.fromString('pedia'));
    expect(toHex(out)).toBe('1021BF0420');
    expect(enc.decode(out).getString()).toBe('pedia');
  });

  it('supports RC4-dropN and hex/base64 keys with round-trip', () => {
    const encHex = new Rc4Encoder('rc4-h', { key: '4B6579', keyFormat: 'hex', drop: 256 });
    const msg = Chain.fromString('Secret stream message');
    const c = encHex.encode(msg);
    expect(encHex.decode(c).getString()).toBe('Secret stream message');

    const encB64 = new Rc4Encoder('rc4-b', { key: 'V2lraQ==', keyFormat: 'base64', drop: 12 });
    const c2 = encB64.encode(msg);
    expect(encB64.decode(c2).getString()).toBe('Secret stream message');
  });

  it('rejects empty or >256 byte keys', () => {
    const empty = new Rc4Encoder('rc4-e', { key: '', keyFormat: 'text' });
    expect(() => empty.encode(Chain.fromString('hi'))).toThrow();
    const tooLong = new Rc4Encoder('rc4-l', { key: 'A'.repeat(257), keyFormat: 'text' });
    expect(() => tooLong.encode(Chain.fromString('hi'))).toThrow();
  });
});

describe('Enigma Machine', () => {
  it('matches known vector: Enigma I, I-II-III, Reflector B, AAA/AAA -> "AAAAA" => "BDZGO"', () => {
    const enc = new EnigmaEncoder('e1', {
      model: 'I',
      rotor1: 'I',
      rotor2: 'II',
      rotor3: 'III',
      reflector: 'B',
      ring1: 'A',
      ring2: 'A',
      ring3: 'A',
      pos1: 'A',
      pos2: 'A',
      pos3: 'A',
      plugboard: '',
    });
    const out = enc.encode(Chain.fromString('AAAAA'));
    expect(out.getString()).toBe('BDZGO');
    expect(enc.decode(out).getString()).toBe('AAAAA');
  });

  it('implements authentic middle-rotor double-stepping', () => {
    // Rotors I (Q), II (E), III (V). Start at A D U:
    // 1st char: III steps U->V (ADV)
    // 2nd char: III is at V -> II steps D->E, III->W (AEW)
    // 3rd char: II is at E -> I steps A->B, II double-steps E->F, III->X (BFX)
    const enc = new EnigmaEncoder('e-ds', {
      model: 'I',
      rotor1: 'I',
      rotor2: 'II',
      rotor3: 'III',
      reflector: 'B',
      pos1: 'A',
      pos2: 'D',
      pos3: 'U',
    });
    enc.encode(Chain.fromString('AAA'));
    expect(enc.lastExecutionMeta.telemetry?.rotorPositions).toBe('B F X');
  });

  it('supports M3, M4, plugboard, case preservation, and round-trips', () => {
    const m4 = new EnigmaEncoder('e-m4', {
      model: 'M4',
      rotor4: 'Beta',
      rotor1: 'VI',
      rotor2: 'VII',
      rotor3: 'VIII',
      reflector: 'B_thin',
      pos4: 'A',
      pos1: 'C',
      pos2: 'M',
      pos3: 'Z',
      plugboard: 'AB CD EF',
      foreignChars: 'keep',
      caseMode: 'maintain',
    });
    const msg = 'Attack at Dawn! 0600';
    const ct = m4.encode(Chain.fromString(msg));
    expect(m4.decode(ct).getString()).toBe(msg);
  });

  it('validates plugboard duplicates and self-pairs', () => {
    const dup = new EnigmaEncoder('e-dup', { plugboard: 'AB AC' });
    expect(() => dup.encode(Chain.fromString('A'))).toThrow();
    const self = new EnigmaEncoder('e-self', { plugboard: 'AA' });
    expect(() => self.encode(Chain.fromString('A'))).toThrow();
  });
});

describe("Bacon's cipher", () => {
  it('matches known 26-letter vectors: "A" -> "AAAAA", "B" -> "AAAAB"', () => {
    const enc = new BaconEncoder('b1', { variant: '26', symbolMode: 'AB' });
    expect(enc.encode(Chain.fromString('A')).getString()).toBe('AAAAA');
    expect(enc.encode(Chain.fromString('B')).getString()).toBe('AAAAB');
  });

  it('tolerates spaces on decode and supports 0/1 and 24-letter variants', () => {
    const enc01 = new BaconEncoder('b2', { variant: '26', symbolMode: '01' });
    const encoded = enc01.encode(Chain.fromString('HELLO'));
    expect(enc01.decode(Chain.fromString(encoded.getString().replace(/\s+/g, ''))).getString()).toBe('HELLO');
    expect(enc01.decode(encoded).getString()).toBe('HELLO');

    const enc24 = new BaconEncoder('b3', { variant: '24', symbolMode: 'AB' });
    expect(enc24.decode(enc24.encode(Chain.fromString('BACON'))).getString()).toBe('BACON');
  });
});

describe('Bifid cipher', () => {
  /**
   * Hand-verified example (default 5x5 square, I/J merged, no keyword, period=0):
   * Grid:
   *   0: A B C D E
   *   1: F G H I K
   *   2: L M N O P
   *   3: Q R S T U
   *   4: V W X Y Z
   * Plaintext: "FLEE"
   *   F=(1,0), L=(2,0), E=(0,4), E=(0,4)
   *   Rows: 1, 2, 0, 0 | Cols: 0, 0, 4, 4
   *   Combined: (1,2)=H, (0,0)=A, (0,0)=A, (4,4)=Z -> "HAAZ"
   */
  it('matches hand-verified example "FLEE" -> "HAAZ"', () => {
    const enc = new BifidEncoder('bf-hand', { keyword: '', period: 0, nonLetters: 'keep' });
    expect(enc.encode(Chain.fromString('FLEE')).getString()).toBe('HAAZ');
    expect(enc.decode(Chain.fromString('HAAZ')).getString()).toBe('FLEE');
  });

  it('satisfies round-trip property decode(encode(x)) = x across random inputs, periods, and keywords', () => {
    const alphabet25 = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // 25-letter square without J
    const rand = makeRng(1337);
    const keywords = ['', 'CRYPTO', 'POLYBIUS', 'DELASTELLE'];
    const periods = [0, 3, 5, 7];

    for (const keyword of keywords) {
      for (const period of periods) {
        const enc = new BifidEncoder('bf-prop', { keyword, period, nonLetters: 'keep' });
        for (let trial = 0; trial < 10; trial++) {
          const len = 5 + Math.floor(rand() * 25);
          let text = '';
          for (let i = 0; i < len; i++) {
            const ch = alphabet25[Math.floor(rand() * alphabet25.length)];
            text += rand() > 0.5 ? ch.toLowerCase() : ch;
            if (i > 0 && i % 6 === 0) text += ' ';
          }
          const ct = enc.encode(Chain.fromString(text));
          const pt = enc.decode(ct);
          expect(pt.getString()).toBe(text);
        }
      }
    }
  });
});

describe('Helper encoders', () => {
  it('round-trips Text to Hex and Text to Base64', () => {
    const hex = new TextToHexEncoder('h1', { uppercase: true, spaced: true });
    const b64 = new TextToBase64Encoder('b1');
    const msg = Chain.fromString('Hello 🚀');
    expect(hex.decode(hex.encode(msg)).getString()).toBe('Hello 🚀');
    expect(b64.decode(b64.encode(msg)).getString()).toBe('Hello 🚀');
  });
});
