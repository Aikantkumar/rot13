import LZString from 'lz-string';
import type { BrickDirection, BrickSettings } from '../engine/Brick';
import type { ViewerFormat } from '../engine/Viewer';

export interface SerializedBrick {
  id: string;
  type: string;
  direction: BrickDirection;
  settings: BrickSettings;
}

export interface SerializedPipeState {
  v: 1;
  inputFormat: ViewerFormat;
  outputFormat: ViewerFormat;
  inputText: string;
  bricks: SerializedBrick[];
}

const HASH_PREFIX = '#p=';
const STORAGE_KEY = 'rot13_last_pipe_v1';

export function serializePipeToHash(state: SerializedPipeState): string {
  const json = JSON.stringify(state);
  const compressed = LZString.compressToEncodedURIComponent(json);
  return `${HASH_PREFIX}${compressed}`;
}

export function deserializePipeFromHash(hash: string): SerializedPipeState | null {
  try {
    if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
    const payload = hash.slice(HASH_PREFIX.length);
    if (!payload) return null;
    const json = LZString.decompressFromEncodedURIComponent(payload);
    if (!json) return null;
    const parsed = JSON.parse(json) as SerializedPipeState;
    if (parsed && parsed.v === 1 && Array.isArray(parsed.bricks)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function savePipeToStorage(storageKeySuffix: string, state: SerializedPipeState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(`${STORAGE_KEY}:${storageKeySuffix}`, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadPipeFromStorage(storageKeySuffix: string): SerializedPipeState | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(`${STORAGE_KEY}:${storageKeySuffix}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SerializedPipeState;
    if (parsed && parsed.v === 1 && Array.isArray(parsed.bricks)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearPipeStorage(storageKeySuffix: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(`${STORAGE_KEY}:${storageKeySuffix}`);
  } catch {
    // Ignore
  }
}
