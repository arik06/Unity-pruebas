import ReactThreeTestRenderer from '@react-three/test-renderer';
import type { Mesh, MeshStandardMaterial } from 'three';
import { describe, expect, it } from 'vitest';
import { ServerRack } from './ServerRack';

describe('ServerRack', () => {
  it('renders the cabinet and 7 server slots with LEDs at the given position', async () => {
    const renderer = await ReactThreeTestRenderer.create(<ServerRack position={[-3.2, 0, -4.6]} />);
    const rackGroup = renderer.scene.children[0];

    expect(rackGroup).toBeDefined();
    expect(rackGroup.props.position).toEqual([-3.2, 0, -4.6]);

    // 1 cabinet + 7 * (1 module + 1 LED) = 15 meshes
    expect(renderer.scene.findAllByType('Mesh')).toHaveLength(15);

    await renderer.unmount();
  });

  it('updates LED emissive intensity over time in useFrame', async () => {
    const renderer = await ReactThreeTestRenderer.create(<ServerRack position={[0, 0, 0]} />);

    await renderer.advanceFrames(2, 0.5);

    const meshes = renderer.scene.findAllByType('Mesh');
    const intensities = meshes
      .map((mesh) => {
        const material = (mesh.instance as Mesh).material as Partial<MeshStandardMaterial>;
        return material.emissiveIntensity;
      })
      .filter((value): value is number => value === 0.2 || value === 2.2);

    expect(intensities).toHaveLength(7);

    await renderer.unmount();
  });
});
