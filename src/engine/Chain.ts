const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder('utf-8', { fatal: false });

export type ChainKind = 'text' | 'bytes';

/**
 * Immutable container wrapping either a UTF-8 string or raw bytes (Uint8Array),
 * converting automatically on demand while tolerating invalid UTF-8 sequences.
 */
export class Chain {
  private readonly textValue: string | null;
  private readonly bytesValue: Uint8Array | null;
  public readonly kind: ChainKind;

  private constructor(kind: ChainKind, textValue: string | null, bytesValue: Uint8Array | null) {
    this.kind = kind;
    this.textValue = textValue;
    this.bytesValue = bytesValue;
  }

  /** Create a Chain from a UTF-8 string. */
  static fromString(text: string): Chain {
    return new Chain('text', text, null);
  }

  /** Create a Chain from raw bytes. */
  static fromBytes(bytes: Uint8Array): Chain {
    return new Chain('bytes', null, new Uint8Array(bytes));
  }

  /** Create an empty text Chain. */
  static empty(): Chain {
    return new Chain('text', '', null);
  }

  /** Return the content as a UTF-8 string (decoding bytes tolerantly if needed). */
  getString(): string {
    if (this.textValue !== null) {
      return this.textValue;
    }
    if (this.bytesValue !== null) {
      return utf8Decoder.decode(this.bytesValue);
    }
    return '';
  }

  /** Return the content as a Uint8Array (encoding UTF-8 text if needed). */
  getBytes(): Uint8Array {
    if (this.bytesValue !== null) {
      return new Uint8Array(this.bytesValue);
    }
    if (this.textValue !== null) {
      return utf8Encoder.encode(this.textValue);
    }
    return new Uint8Array(0);
  }

  /** Number of UTF-8 bytes in this Chain. */
  get byteLength(): number {
    return this.getBytes().length;
  }

  /** Number of UTF-16 code units in this Chain's string representation. */
  get charLength(): number {
    return this.getString().length;
  }
}
