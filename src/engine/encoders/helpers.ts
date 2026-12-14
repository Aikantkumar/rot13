import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';
import { base64ToBytes, bytesToBase64, parseHex } from '../Viewer';

export interface HexHelperSettings extends BrickSettings {
  uppercase: boolean;
  spaced: boolean;
}

export const textToHexMeta: EncoderMetadata = {
  id: 'text-to-hex',
  name: 'Text to Hex',
  category: 'Encoding',
  description: 'Convert UTF-8 text or bytes to hexadecimal representation.',
  explainer:
    'Encodes raw bytes into two-digit hexadecimal pairs (00–FF), and decodes hexadecimal strings back into UTF-8 bytes.',
  invertible: true,
  settingsSchema: [
    {
      key: 'uppercase',
      label: 'Uppercase Hex',
      type: 'boolean',
      defaultValue: true,
    },
    {
      key: 'spaced',
      label: 'Space-separated',
      type: 'boolean',
      defaultValue: false,
    },
  ],
};

export class TextToHexEncoder extends Encoder<HexHelperSettings> {
  constructor(
    id: string,
    settings?: Partial<HexHelperSettings>,
    direction: BrickDirection = 'encode',
  ) {
    super(id, textToHexMeta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const bytes = chain.getBytes();
    const upper = Boolean(this.settings.uppercase);
    const sep = this.settings.spaced ? ' ' : '';
    const hex = Array.from(bytes, (b) => {
      const h = b.toString(16).padStart(2, '0');
      return upper ? h.toUpperCase() : h;
    }).join(sep);
    return Chain.fromString(hex);
  }

  decode(chain: Chain): Chain {
    return Chain.fromBytes(parseHex(chain.getString()));
  }
}

export const textToBase64Meta: EncoderMetadata = {
  id: 'text-to-base64',
  name: 'Text to Base64',
  category: 'Encoding',
  description: 'Encode UTF-8 text or bytes as Base64.',
  explainer:
    'Encodes arbitrary bytes into ASCII Base64 text using the standard A–Z, a–z, 0–9, +, / alphabet, and decodes Base64 back to bytes.',
  invertible: true,
  settingsSchema: [],
};

export class TextToBase64Encoder extends Encoder {
  constructor(id: string, settings?: Partial<BrickSettings>, direction: BrickDirection = 'encode') {
    super(id, textToBase64Meta, settings, direction);
  }

  encode(chain: Chain): Chain {
    return Chain.fromString(bytesToBase64(chain.getBytes()));
  }

  decode(chain: Chain): Chain {
    return Chain.fromBytes(base64ToBytes(chain.getString()));
  }
}

export const bytesViewerMeta: EncoderMetadata = {
  id: 'bytes-viewer',
  name: 'Bytes Inspector',
  category: 'Encoding',
  description: 'Pass-through byte inspector showing byte length and hex preview.',
  explainer:
    'Passes the Chain through unchanged while displaying the live byte count and a hex preview in its telemetry badge—useful mid-pipe after binary ciphers like RC4.',
  invertible: true,
  settingsSchema: [],
};

export class BytesViewerEncoder extends Encoder {
  constructor(id: string, settings?: Partial<BrickSettings>, direction: BrickDirection = 'encode') {
    super(id, bytesViewerMeta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const bytes = chain.getBytes();
    const preview = Array.from(bytes.slice(0, 8), (b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
    this.lastExecutionMeta = {
      telemetry: {
        bytes: `${bytes.length} B${bytes.length > 0 ? ` (${preview}${bytes.length > 8 ? ' …' : ''})` : ''}`,
      },
    };
    return Chain.fromBytes(bytes);
  }

  decode(chain: Chain): Chain {
    return this.encode(chain);
  }
}

registerEncoder({
  ...textToHexMeta,
  factory: (id, settings, direction) =>
    new TextToHexEncoder(id, settings as Partial<HexHelperSettings>, direction),
});

registerEncoder({
  ...textToBase64Meta,
  factory: (id, settings, direction) => new TextToBase64Encoder(id, settings, direction),
});

registerEncoder({
  ...bytesViewerMeta,
  factory: (id, settings, direction) => new BytesViewerEncoder(id, settings, direction),
});
