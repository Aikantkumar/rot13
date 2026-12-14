import type { BrickDirection, BrickSettings } from '../Brick';
import { Chain } from '../Chain';
import { Encoder, type EncoderMetadata } from '../Encoder';
import { registerEncoder } from '../registry';

export type RotVariant = 'rot13' | 'rot5' | 'rot18' | 'rot47';

export interface Rot13Settings extends BrickSettings {
  variant: RotVariant;
}

export const rot13Meta: EncoderMetadata = {
  id: 'rot13',
  name: 'ROT13',
  category: 'Simple substitution',
  description: 'Rotate Latin letters, digits, or ASCII characters by a fixed offset.',
  explainer:
    'ROT13 ("rotate by 13 places") is a simple Caesar cipher that replaces each letter with the 13th letter after it in the Latin alphabet. Because the alphabet has 26 letters, applying ROT13 twice returns the original text. Variants include ROT5 (digits 0–9), ROT18 (ROT13 + ROT5), and ROT47 (printable ASCII 33–126).',
  invertible: true,
  settingsSchema: [
    {
      key: 'variant',
      label: 'Variant',
      type: 'select',
      defaultValue: 'rot13',
      options: [
        { label: 'ROT13 (Letters A–Z)', value: 'rot13' },
        { label: 'ROT5 (Digits 0–9)', value: 'rot5' },
        { label: 'ROT18 (Letters + Digits)', value: 'rot18' },
        { label: 'ROT47 (ASCII 33–126)', value: 'rot47' },
      ],
    },
  ],
};

function transformRot(input: string, variant: RotVariant): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (variant === 'rot47') {
      if (code >= 33 && code <= 126) {
        out += String.fromCharCode(33 + ((code - 33 + 47) % 94));
      } else {
        out += input[i];
      }
      continue;
    }

    if ((variant === 'rot13' || variant === 'rot18') && code >= 65 && code <= 90) {
      out += String.fromCharCode(65 + ((code - 65 + 13) % 26));
    } else if ((variant === 'rot13' || variant === 'rot18') && code >= 97 && code <= 122) {
      out += String.fromCharCode(97 + ((code - 97 + 13) % 26));
    } else if ((variant === 'rot5' || variant === 'rot18') && code >= 48 && code <= 57) {
      out += String.fromCharCode(48 + ((code - 48 + 5) % 10));
    } else {
      out += input[i];
    }
  }
  return out;
}

export class Rot13Encoder extends Encoder<Rot13Settings> {
  constructor(id: string, settings?: Partial<Rot13Settings>, direction: BrickDirection = 'encode') {
    super(id, rot13Meta, settings, direction);
  }

  encode(chain: Chain): Chain {
    const variant = (this.settings.variant || 'rot13') as RotVariant;
    return Chain.fromString(transformRot(chain.getString(), variant));
  }

  decode(chain: Chain): Chain {
    // All ROT13/ROT5/ROT18/ROT47 variants are involutions.
    return this.encode(chain);
  }
}

registerEncoder({
  ...rot13Meta,
  factory: (id, settings, direction) =>
    new Rot13Encoder(id, settings as Partial<Rot13Settings>, direction),
});
