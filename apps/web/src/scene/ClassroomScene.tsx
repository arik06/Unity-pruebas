import { PlayerControls } from '../controls/PlayerControls';
import { Desk } from './Desk';
import { Room } from './Room';
import { ServerRack } from './ServerRack';

export function ClassroomScene() {
  return (
    <>
      <color attach="background" args={['#020617']} />
      <Room />

      {/* Fila de escritorios con computadoras */}
      <Desk position={[-2.2, 0, 1.2]} />
      <Desk position={[0, 0, 1.2]} />
      <Desk position={[2.2, 0, 1.2]} />

      {/* Zona de servidores al fondo */}
      <ServerRack position={[-3.2, 0, -4.6]} />
      <ServerRack position={[-2.0, 0, -4.6]} />
      <ServerRack position={[2.0, 0, -4.6]} />
      <ServerRack position={[3.2, 0, -4.6]} />

      <PlayerControls />
    </>
  );
}
