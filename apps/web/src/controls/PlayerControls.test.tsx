import ReactThreeTestRenderer from '@react-three/test-renderer';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

let mockSession: object | null = null;
const orbitControlsSpy = vi.fn(() => null);
const xrOriginSpy = vi.fn<(props: { position: [number, number, number] }) => null>(() => null);

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => orbitControlsSpy(),
}));

vi.mock('@react-three/xr', () => ({
  useXR: (selector: (state: { session: object | null }) => unknown) =>
    selector({ session: mockSession }),
  useXRInputSourceState: () => undefined,
  XROrigin: ({
    position,
    children,
  }: {
    position: [number, number, number];
    children?: ReactNode;
  }) => {
    xrOriginSpy({ position });
    return <group position={position}>{children}</group>;
  },
}));

import { PlayerControls } from './PlayerControls';

describe('PlayerControls', () => {
  beforeEach(() => {
    mockSession = null;
  });

  it('renders XROrigin and OrbitControls when outside a VR session', async () => {
    const renderer = await ReactThreeTestRenderer.create(<PlayerControls />);

    expect(xrOriginSpy).toHaveBeenCalledWith({ position: [0, 0, 4.2] });
    expect(orbitControlsSpy).toHaveBeenCalledTimes(1);

    await renderer.unmount();
  });

  it('hides OrbitControls when inside a VR session', async () => {
    mockSession = {};
    const renderer = await ReactThreeTestRenderer.create(<PlayerControls />);

    expect(xrOriginSpy).toHaveBeenCalledWith({ position: [0, 0, 4.2] });
    expect(orbitControlsSpy).not.toHaveBeenCalled();

    await renderer.unmount();
  });

  it('registers and removes keyboard listeners on mount/unmount', async () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    const removeSpy = vi.spyOn(window, 'removeEventListener');

    const renderer = await ReactThreeTestRenderer.create(<PlayerControls />);

    expect(addSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
    expect(addSpy).toHaveBeenCalledWith('keyup', expect.any(Function));

    await renderer.unmount();

    expect(removeSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
    expect(removeSpy).toHaveBeenCalledWith('keyup', expect.any(Function));

    addSpy.mockRestore();
    removeSpy.mockRestore();
  });
});
