import type { BrickDirection } from './Brick';
import { Chain } from './Chain';
import type { Encoder } from './Encoder';
import { Viewer } from './Viewer';

export type NodeStatus = 'ok' | 'waiting' | 'error';

export interface BrickRunState {
  status: NodeStatus;
  error?: string;
  telemetry?: Record<string, string>;
}

export interface PipeRunResult {
  direction: 'forward' | 'backward';
  inputText: string;
  outputText: string;
  inputChain: Chain | null;
  outputChain: Chain | null;
  inputState: BrickRunState;
  outputState: BrickRunState;
  encoderStates: Record<string, BrickRunState>;
  isInvertible: boolean;
}

function flipDirection(dir: BrickDirection): BrickDirection {
  return dir === 'encode' ? 'decode' : 'encode';
}

/**
 * Ordered pipeline: [Viewer(input), ...Encoders, Viewer(output)].
 * Supports bidirectional propagation with per-brick error isolation.
 */
export class Pipe {
  public inputViewer: Viewer;
  public encoders: Encoder[];
  public outputViewer: Viewer;

  constructor(inputViewer: Viewer, encoders: Encoder[], outputViewer: Viewer) {
    this.inputViewer = inputViewer;
    this.encoders = encoders;
    this.outputViewer = outputViewer;
  }

  /** True only when every encoder in the pipe supports reverse propagation. */
  get isInvertible(): boolean {
    return this.encoders.every((enc) => enc.invertible);
  }

  /** Run forward from the input viewer through all encoders to the output viewer. */
  runForward(inputRaw: string): PipeRunResult {
    const encoderStates: Record<string, BrickRunState> = {};
    let currentChain: Chain;

    try {
      currentChain = this.inputViewer.parseInput(inputRaw);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      for (const enc of this.encoders) {
        encoderStates[enc.id] = { status: 'waiting', error: 'Waiting for valid input' };
      }
      return {
        direction: 'forward',
        inputText: inputRaw,
        outputText: '',
        inputChain: null,
        outputChain: null,
        inputState: { status: 'error', error: message },
        outputState: { status: 'waiting', error: 'Waiting for valid input' },
        encoderStates,
        isInvertible: this.isInvertible,
      };
    }

    const inputChain = currentChain;
    let failed = false;

    for (const enc of this.encoders) {
      if (failed) {
        encoderStates[enc.id] = { status: 'waiting', error: 'Waiting for valid input' };
        continue;
      }
      try {
        currentChain = enc.process(currentChain);
        encoderStates[enc.id] = {
          status: 'ok',
          telemetry: enc.lastExecutionMeta.telemetry,
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        encoderStates[enc.id] = { status: 'error', error: message };
        failed = true;
      }
    }

    if (failed) {
      return {
        direction: 'forward',
        inputText: inputRaw,
        outputText: '',
        inputChain,
        outputChain: null,
        inputState: { status: 'ok' },
        outputState: { status: 'waiting', error: 'Waiting for valid input' },
        encoderStates,
        isInvertible: this.isInvertible,
      };
    }

    return {
      direction: 'forward',
      inputText: inputRaw,
      outputText: this.outputViewer.formatChain(currentChain),
      inputChain,
      outputChain: currentChain,
      inputState: { status: 'ok' },
      outputState: { status: 'ok' },
      encoderStates,
      isInvertible: this.isInvertible,
    };
  }

  /** Run backward from the output viewer through all encoders in reverse order. */
  runBackward(outputRaw: string): PipeRunResult {
    const encoderStates: Record<string, BrickRunState> = {};

    if (!this.isInvertible) {
      for (const enc of this.encoders) {
        encoderStates[enc.id] = { status: 'ok' };
      }
      return {
        direction: 'backward',
        inputText: '',
        outputText: outputRaw,
        inputChain: null,
        outputChain: null,
        inputState: { status: 'waiting', error: 'Pipe is not invertible' },
        outputState: { status: 'error', error: 'Pipe contains a non-invertible encoder' },
        encoderStates,
        isInvertible: false,
      };
    }

    let currentChain: Chain;
    try {
      currentChain = this.outputViewer.parseInput(outputRaw);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      for (const enc of this.encoders) {
        encoderStates[enc.id] = { status: 'waiting', error: 'Waiting for valid input' };
      }
      return {
        direction: 'backward',
        inputText: '',
        outputText: outputRaw,
        inputChain: null,
        outputChain: null,
        inputState: { status: 'waiting', error: 'Waiting for valid input' },
        outputState: { status: 'error', error: message },
        encoderStates,
        isInvertible: true,
      };
    }

    const outputChain = currentChain;
    let failed = false;

    for (let i = this.encoders.length - 1; i >= 0; i--) {
      const enc = this.encoders[i];
      if (failed) {
        encoderStates[enc.id] = { status: 'waiting', error: 'Waiting for valid input' };
        continue;
      }
      try {
        currentChain = enc.process(currentChain, flipDirection(enc.direction));
        encoderStates[enc.id] = {
          status: 'ok',
          telemetry: enc.lastExecutionMeta.telemetry,
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        encoderStates[enc.id] = { status: 'error', error: message };
        failed = true;
      }
    }

    if (failed) {
      return {
        direction: 'backward',
        inputText: '',
        outputText: outputRaw,
        inputChain: null,
        outputChain,
        inputState: { status: 'waiting', error: 'Waiting for valid input' },
        outputState: { status: 'ok' },
        encoderStates,
        isInvertible: true,
      };
    }

    return {
      direction: 'backward',
      inputText: this.inputViewer.formatChain(currentChain),
      outputText: outputRaw,
      inputChain: currentChain,
      outputChain,
      inputState: { status: 'ok' },
      outputState: { status: 'ok' },
      encoderStates,
      isInvertible: true,
    };
  }
}
