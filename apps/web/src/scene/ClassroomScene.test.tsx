import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, expect, it, vi } from 'vitest';

const roomSpy = vi.fn(() => null);
const deskSpy = vi.fn<(props: { position: [number, number, number] }) => null>(() => null);
const serverRackSpy = vi.fn<(props: { position: [number, number, number] }) => null>(() => null);
const playerControlsSpy = vi.fn(() => null);

vi.mock('./Room', () => ({
  Room: () => roomSpy(),
}));

vi.mock('./Desk', () => ({
  Desk: (props: { position: [number, number, number] }) => deskSpy(props),
}));

vi.mock('./ServerRack', () => ({
  ServerRack: (props: { position: [number, number, number] }) => serverRackSpy(props),
}));

vi.mock('../controls/PlayerControls', () => ({
  PlayerControls: () => playerControlsSpy(),
}));

import { ClassroomScene } from './ClassroomScene';

describe('ClassroomScene', () => {
  it('composes Room, 3 Desks, 4 ServerRacks, and PlayerControls', async () => {
    const renderer = await ReactThreeTestRenderer.create(<ClassroomScene />);

    expect(roomSpy).toHaveBeenCalledTimes(1);
    expect(deskSpy).toHaveBeenCalledTimes(3);
    expect(serverRackSpy).toHaveBeenCalledTimes(4);
    expect(playerControlsSpy).toHaveBeenCalledTimes(1);

    await renderer.unmount();
  });
});
