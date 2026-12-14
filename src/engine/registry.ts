import type { BrickDirection, BrickSettings } from './Brick';
import type { Encoder, EncoderCategory, EncoderMetadata } from './Encoder';

export type EncoderFactory = (
  id: string,
  settings?: Partial<BrickSettings>,
  direction?: BrickDirection,
) => Encoder;

export interface RegisteredEncoder extends EncoderMetadata {
  factory: EncoderFactory;
}

const encoderRegistry = new Map<string, RegisteredEncoder>();

/**
 * Register an encoder implementation so it can be discovered in the tool library,
 * insert menus, URL hash restoration, and preset pipes.
 */
export function registerEncoder(entry: RegisteredEncoder): void {
  encoderRegistry.set(entry.id, entry);
}

/** Retrieve a registered encoder definition by id. */
export function getEncoderDefinition(id: string): RegisteredEncoder | undefined {
  return encoderRegistry.get(id);
}

/** Instantiate an encoder brick by id. */
export function createEncoder(
  typeId: string,
  id: string,
  settings?: Partial<BrickSettings>,
  direction: BrickDirection = 'encode',
): Encoder {
  const def = encoderRegistry.get(typeId);
  if (!def) {
    throw new Error(`Unknown encoder type: "${typeId}"`);
  }
  return def.factory(id, settings, direction);
}

/** Return all registered encoders in insertion order. */
export function listEncoders(): RegisteredEncoder[] {
  return Array.from(encoderRegistry.values());
}

/** Group registered encoders by category in a consistent display order. */
export function listEncodersByCategory(): Array<{
  category: EncoderCategory;
  encoders: RegisteredEncoder[];
}> {
  const order: EncoderCategory[] = [
    'Simple substitution',
    'Polybius square',
    'Cipher machines',
    'Modern cryptography',
    'Encoding',
  ];
  const groups = new Map<EncoderCategory, RegisteredEncoder[]>();
  for (const cat of order) {
    groups.set(cat, []);
  }
  for (const enc of encoderRegistry.values()) {
    const list = groups.get(enc.category);
    if (list) {
      list.push(enc);
    } else {
      groups.set(enc.category, [enc]);
    }
  }
  return order
    .map((category) => ({ category, encoders: groups.get(category) ?? [] }))
    .filter((g) => g.encoders.length > 0);
}
