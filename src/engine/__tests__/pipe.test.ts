import { describe, expect, it } from 'vitest';
import { AffineEncoder } from '../encoders/affine';
import { BaconEncoder } from '../encoders/bacon';
import { EnigmaEncoder } from '../encoders/enigma';
import { Rc4Encoder } from '../encoders/rc4';
import { Rot13Encoder } from '../encoders/rot13';
import { Pipe } from '../Pipe';
import { Viewer } from '../Viewer';

describe('Pipe bidirectional propagation & error isolation', () => {
  it('propagates forward and backward through multi-stage invertible pipes', () => {
    const pipe = new Pipe(
      new Viewer('in', 'input', 'text'),
      [
        new AffineEncoder('aff', { a: 5, b: 8 }, 'encode'),
        new Rot13Encoder('rot', { variant: 'rot13' }, 'encode'),
      ],
      new Viewer('out', 'output', 'text'),
    );

    const fwd = pipe.runForward('Hello');
    expect(fwd.inputState.status).toBe('ok');
    expect(fwd.outputState.status).toBe('ok');
    expect(fwd.outputText).not.toBe('Hello');

    const bwd = pipe.runBackward(fwd.outputText);
    expect(bwd.inputText).toBe('Hello');
  });

  it('handles Enigma -> Bacon -> RC4 -> Hex output pipe', () => {
    const pipe = new Pipe(
      new Viewer('in', 'input', 'text'),
      [
        new EnigmaEncoder('enigma', { model: 'I', pos1: 'A', pos2: 'A', pos3: 'A' }),
        new BaconEncoder('bacon', { variant: '26', symbolMode: 'AB' }),
        new Rc4Encoder('rc4', { key: 'Secret', keyFormat: 'text', drop: 0 }),
      ],
      new Viewer('out', 'output', 'hex'),
    );

    const res1 = pipe.runForward('HELLO');
    expect(res1.outputState.status).toBe('ok');
    expect(res1.outputText.length).toBeGreaterThan(0);

    // Flipping RC4 key changes output
    pipe.encoders[2].updateSettings({ key: 'Changed' });
    const res2 = pipe.runForward('HELLO');
    expect(res2.outputText).not.toBe(res1.outputText);
  });

  it('isolates brick errors and marks downstream nodes as waiting', () => {
    const pipe = new Pipe(
      new Viewer('in', 'input', 'text'),
      [
        new EnigmaEncoder('enigma', { plugboard: 'AA' }), // invalid self-pair
        new Rot13Encoder('rot', { variant: 'rot13' }),
      ],
      new Viewer('out', 'output', 'text'),
    );

    const res = pipe.runForward('HELLO');
    expect(res.encoderStates.enigma.status).toBe('error');
    expect(res.encoderStates.rot.status).toBe('waiting');
    expect(res.outputState.status).toBe('waiting');
  });
});
