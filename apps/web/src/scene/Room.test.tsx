import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, expect, it } from 'vitest';
import { Room } from './Room';

describe('Room', () => {
  it('renders lighting, floor, grid helper, and three walls', async () => {
    const renderer = await ReactThreeTestRenderer.create(<Room />);
    const rootGroup = renderer.scene.children[0];

    expect(rootGroup).toBeDefined();
    expect(renderer.scene.findAllByType('AmbientLight')).toHaveLength(1);
    expect(renderer.scene.findAllByType('DirectionalLight')).toHaveLength(1);
    expect(renderer.scene.findAllByType('PointLight')).toHaveLength(1);
    expect(renderer.scene.findAllByType('GridHelper')).toHaveLength(1);

    // Piso + pared trasera + pared izquierda + pared derecha
    expect(renderer.scene.findAllByType('Mesh')).toHaveLength(4);

    await renderer.unmount();
  });
});
