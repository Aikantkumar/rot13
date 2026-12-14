import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';
import { base64ToBytes, parseHex } from '../Viewer';

export interface Rc4Settings extends BrickSettings {
  key: string;
  keyFormat: 'text' | 'hex' | 'base64';
  drop: number;
}

const utf8Encoder = new TextEncoder();

export const rc4Meta: EncoderMetadata = {
  id: 'rc4',
  name: 'RC4',
  category: 'Modern cryptography',
  description: 'Symmetric stream cipher (with optional RC4-dropN keystream discard).',
  explainer:
    'RC4 (Rivest Cipher 4) generates a pseudorandom keystream from a 1–256 byte key and XORs it with the plaintext. Because XOR is symmetric, encryption and decryption are identical operations. Optional drop-N discards the first N keystream bytes.',
  invertible: true,
  prefersBinaryOutput: true,
  securityNotice: 'RC4 is cryptographically broken, use for learning only.',
  settingsSchema: [
    {
      key: 'key',
      label: 'Key',
      type: 'text',
      defaultValue: 'Key',
      placeholder: '1–256 byte key',
      monospace: true,
    },
    {
      key: 'keyFormat',
      label: 'Key Format',
      type: 'segmented',
      defaultValue: 'text',
      options: [
        { label: 'Text', value: 'text' },
        { label: 'Hex', value: 'hex' },
        { label: 'Base64', value: 'base64' },
      ],
    },
    {
      key: 'drop',
      label: 'Drop N Bytes (RC4-drop)',
      type: 'number',
      defaultValue: 0,
      min: 0,
      max: 4096,
      step: 1,
    },
  ],
};

function parseKeyBytes(key: string, format: 'text' | 'hex' | 'base64'): Uint8Array {
  let bytes: Uint8Array;
  if (format === 'hex') {
    bytes = parseHex(key);
  } else if (format === 'base64') {
    bytes = base64ToBytes(key);
  } else {
    bytes = utf8Encoder.encode(key);
  }

  if (bytes.length < 1 || bytes.length > 256) {
    throw new Error(`RC4 key length must be 1–256 bytes (got ${bytes.length}).`);
  }
  return bytes;
}

function rc4Crypt(data: Uint8Array, key: Uint8Array, drop: number): Uint8Array {
  const s = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    s[i] = i;
  }

  // KSA (Key-Scheduling Algorithm)
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + key[i % key.length]) & 0xff;
    const tmp = s[i];
    s[i] = s[j];
    s[j] = tmp;
  }

  // PRGA (Pseudo-Random Generation Algorithm)
  let i = 0;
  j = 0;

  for (let d = 0; d < drop; d++) {
    i = (i + 1) & 0xff;
    j = (j + s[i]) & 0xff;
    const tmp = s[i];
    s[i] = s[j];
    s[j] = tmp;
  }

  const out = new Uint8Array(data.length);
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 0xff;
    j = (j + s[i]) & 0xff;
    const tmp = s[i];
    s[i] = s[j];
    s[j] = tmp;
    const keystreamByte = s[(s[i] + s[j]) & 0xff];
    out[k] = data[k] ^ keystreamByte;
  }
  return out;
}

export class Rc4Encoder extends Encoder<Rc4Settings> {
  constructor(id: string, settings?: Partial<Rc4Settings>, direction: BrickDirection = 'encode') {
    super(id, rc4Meta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const keyBytes = parseKeyBytes(this.settings.key ?? '', this.settings.keyFormat || 'text');
    const drop = Number(this.settings.drop ?? 0);
    if (!Number.isInteger(drop) || drop < 0) {
      throw new Error('Drop N bytes must be a non-negative integer.');
    }
    const output = rc4Crypt(chain.getBytes(), keyBytes, drop);
    return Chain.fromBytes(output);
  }

  decode(chain: Chain): Chain {
    // RC4 is symmetric (XOR with same keystream).
    return this.encode(chain);
  }
}

registerEncoder({
  ...rc4Meta,
  factory: (id, settings, direction) =>
    new Rc4Encoder(id, settings as Partial<Rc4Settings>, direction),
});
