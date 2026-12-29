import ReactThreeTestRenderer from '@react-three/test-renderer';
import { describe, expect, it } from 'vitest';
import { Desk } from './Desk';

describe('Desk', () => {
  it('positions and rotates the desk group according to props', async () => {
    const renderer = await ReactThreeTestRenderer.create(
      <Desk position={[2, 0, -1.5]} rotationY={Math.PI / 2} />,
    );
    const deskGroup = renderer.scene.children[0];

    expect(deskGroup).toBeDefined();
    expect(deskGroup.props.position).toEqual([2, 0, -1.5]);
    expect(deskGroup.props.rotation).toEqual([0, Math.PI / 2, 0]);

    await renderer.unmount();
  });

  it('renders tabletop, 4 legs, monitor stand, monitor, screen, and keyboard', async () => {
    const renderer = await ReactThreeTestRenderer.create(<Desk position={[0, 0, 0]} />);
    const meshes = renderer.scene.findAllByType('Mesh');

    // 1 tabletop + 4 legs + 1 monitor base + 1 monitor body + 1 screen + 1 keyboard = 9 meshes
    expect(meshes).toHaveLength(9);

    await renderer.unmount();
  });
});
