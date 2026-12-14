import { Brick, type BrickDirection, type BrickSettings, type SettingFieldSchema } from './Brick';
import type { Chain } from './Chain';

export type EncoderCategory =
  | 'Simple substitution'
  | 'Polybius square'
  | 'Cipher machines'
  | 'Modern cryptography'
  | 'Encoding';

export interface EncoderMetadata {
  id: string;
  name: string;
  category: EncoderCategory;
  description: string;
  explainer: string;
  invertible: boolean;
  prefersBinaryOutput?: boolean;
  securityNotice?: string;
  settingsSchema: SettingFieldSchema[];
}

export interface EncoderExecutionMeta {
  /** Optional live telemetry (e.g., final Enigma rotor positions). */
  telemetry?: Record<string, string>;
}

/**
 * Base class for all data-transforming bricks in a Pipe.
 */
export abstract class Encoder<TSettings extends BrickSettings = BrickSettings> extends Brick<TSettings> {
  public readonly meta: EncoderMetadata;
  public lastExecutionMeta: EncoderExecutionMeta = {};

  constructor(
    id: string,
    meta: EncoderMetadata,
    settings?: Partial<TSettings>,
    direction: BrickDirection = 'encode',
  ) {
    const defaults = Brick.defaultsFromSchema(meta.settingsSchema) as TSettings;
    super(id, meta.id, { ...defaults, ...settings } as TSettings, direction);
    this.meta = meta;
  }

  /** Whether this encoder can be run in reverse during output-to-input propagation. */
  get invertible(): boolean {
    return this.meta.invertible;
  }

  /** Process the input chain according to the current (or overridden) direction. */
  process(chain: Chain, directionOverride?: BrickDirection): Chain {
    this.lastExecutionMeta = {};
    const dir = directionOverride ?? this.direction;
    return dir === 'encode' ? this.encode(chain) : this.decode(chain);
  }

  abstract encode(chain: Chain): Chain;
  abstract decode(chain: Chain): Chain;
}
