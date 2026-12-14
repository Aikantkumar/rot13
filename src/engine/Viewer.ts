import { Brick, type BrickSettings } from './Brick';
import { Chain } from './Chain';

export type ViewerFormat = 'text' | 'hex' | 'base64' | 'binary' | 'decimal';

export interface ViewerSettings extends BrickSettings {
  format: ViewerFormat;
}

const utf8Decoder = new TextDecoder('utf-8', { fatal: false });

/**
 * Viewer brick: parses user-edited text in a chosen representation into a Chain,
 * and formats a Chain back into that representation for display.
 */
export class Viewer extends Brick<ViewerSettings> {
  public readonly role: 'input' | 'output';

  constructor(id: string, role: 'input' | 'output', format: ViewerFormat = 'text') {
    super(id, `viewer-${role}`, { format }, 'encode');
    this.role = role;
  }

  get format(): ViewerFormat {
    return this.settings.format;
  }

  set format(next: ViewerFormat) {
    this.settings = { ...this.settings, format: next };
  }

  /** Format a Chain into the viewer's selected display string. */
  formatChain(chain: Chain): string {
    switch (this.format) {
      case 'text':
        return chain.getString();
      case 'hex':
        return Array.from(chain.getBytes(), (b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
      case 'base64':
        return bytesToBase64(chain.getBytes());
      case 'binary':
        return Array.from(chain.getBytes(), (b) => b.toString(2).padStart(8, '0')).join(' ');
      case 'decimal':
        return Array.from(chain.getBytes(), (b) => b.toString(10)).join(' ');
      default:
        return chain.getString();
    }
  }

  /** Parse a string in the viewer's selected format into a Chain. Throws on invalid format. */
  parseInput(raw: string): Chain {
    switch (this.format) {
      case 'text':
        return Chain.fromString(raw);
      case 'hex':
        return Chain.fromBytes(parseHex(raw));
      case 'base64':
        return Chain.fromBytes(base64ToBytes(raw));
      case 'binary':
        return Chain.fromBytes(parseBinary(raw));
      case 'decimal':
        return Chain.fromBytes(parseDecimal(raw));
      default:
        return Chain.fromString(raw);
    }
  }

  /** Safely decode bytes for preview if needed. */
  static decodeUtf8(bytes: Uint8Array): string {
    return utf8Decoder.decode(bytes);
  }
}

export function parseHex(raw: string): Uint8Array {
  const cleaned = raw.replace(/\s+/g, '');
  if (cleaned.length === 0) return new Uint8Array(0);
  if (cleaned.length % 2 !== 0) {
    throw new Error('Hex input must have an even number of hex digits.');
  }
  if (!/^[0-9a-fA-F]+$/.test(cleaned)) {
    throw new Error('Hex input contains non-hexadecimal characters.');
  }
  const out = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function bytesToBase64(bytes: Uint8Array): string {
  if (bytes.length === 0) return '';
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function base64ToBytes(raw: string): Uint8Array {
  const trimmed = raw.replace(/\s+/g, '');
  if (trimmed.length === 0) return new Uint8Array(0);
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(trimmed) || trimmed.length % 4 !== 0) {
    throw new Error('Invalid Base64 string.');
  }
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(trimmed, 'base64'));
  }
  const binary = atob(trimmed);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function parseBinary(raw: string): Uint8Array {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return new Uint8Array(0);
  const tokens = trimmed.includes(' ')
    ? trimmed.split(/\s+/)
    : trimmed.match(/.{1,8}/g) ?? [];
  const out = new Uint8Array(tokens.length);
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!/^[01]{1,8}$/.test(tok)) {
      throw new Error(`Invalid binary byte "${tok}". Expected 1–8 bits.`);
    }
    out[i] = parseInt(tok, 2);
  }
  return out;
}

function parseDecimal(raw: string): Uint8Array {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return new Uint8Array(0);
  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  const out = new Uint8Array(tokens.length);
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!/^\d+$/.test(tok)) {
      throw new Error(`Invalid decimal byte "${tok}".`);
    }
    const val = Number(tok);
    if (val < 0 || val > 255) {
      throw new Error(`Decimal byte ${val} out of range (0–255).`);
    }
    out[i] = val;
  }
  return out;
}
