import { OrbitControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useXR, useXRInputSourceState, XROrigin } from '@react-three/xr';
import { useEffect, useRef } from 'react';
import { Group, Vector3 } from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

const MOVE_SPEED = 3.2;
const SNAP_ANGLE = Math.PI / 4;
const BOUNDS = { x: 7.2, z: 5.2 };
const UP = new Vector3(0, 1, 0);

export function PlayerControls() {
  const session = useXR((s) => s.session);
  const leftController = useXRInputSourceState('controller', 'left');
  const rightController = useXRInputSourceState('controller', 'right');

  const originRef = useRef<Group>(null);
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const keys = useRef<Record<string, boolean>>({});
  const snapCooldown = useRef(0);

  const forward = useRef(new Vector3());
  const right = useRef(new Vector3());
  const move = useRef(new Vector3());

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      keys.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    const camera = state.camera;
    const step = Math.min(delta, 0.05) * MOVE_SPEED;

    camera.getWorldDirection(forward.current);
    forward.current.y = 0;
    if (forward.current.lengthSq() > 0) forward.current.normalize();
    right.current.crossVectors(forward.current, UP).normalize();

    move.current.set(0, 0, 0);

    // 2. Movimiento en VR (controles Quest 2)
    if (session && originRef.current) {
      const leftStick = leftController?.gamepad?.['xr-standard-thumbstick'];
      if (leftStick) {
        const x = Math.abs(leftStick.xAxis ?? 0) > 0.15 ? (leftStick.xAxis ?? 0) : 0;
        const y = Math.abs(leftStick.yAxis ?? 0) > 0.15 ? (leftStick.yAxis ?? 0) : 0;
        move.current.addScaledVector(forward.current, -y * step);
        move.current.addScaledVector(right.current, x * step);
      }

      originRef.current.position.add(move.current);
      originRef.current.position.x = Math.max(
        -BOUNDS.x,
        Math.min(BOUNDS.x, originRef.current.position.x),
      );
      originRef.current.position.z = Math.max(
        -BOUNDS.z,
        Math.min(BOUNDS.z, originRef.current.position.z),
      );

      // Giro por pasos (stick derecho)
      snapCooldown.current = Math.max(0, snapCooldown.current - delta);
      const rightStick = rightController?.gamepad?.['xr-standard-thumbstick'];
      const rx = rightStick?.xAxis ?? 0;
      if (Math.abs(rx) > 0.7 && snapCooldown.current <= 0) {
        originRef.current.rotation.y += rx > 0 ? -SNAP_ANGLE : SNAP_ANGLE;
        snapCooldown.current = 0.35;
      }
      return;
    }

    // 3. Movimiento en PC (WASD / flechas)
    const k = keys.current;
    if (k.KeyW || k.ArrowUp) move.current.addScaledVector(forward.current, step);
    if (k.KeyS || k.ArrowDown) move.current.addScaledVector(forward.current, -step);
    if (k.KeyD || k.ArrowRight) move.current.addScaledVector(right.current, step);
    if (k.KeyA || k.ArrowLeft) move.current.addScaledVector(right.current, -step);

    if (move.current.lengthSq() > 0 && orbitRef.current) {
      const nextX = Math.max(-BOUNDS.x, Math.min(BOUNDS.x, camera.position.x + move.current.x));
      const nextZ = Math.max(-BOUNDS.z, Math.min(BOUNDS.z, camera.position.z + move.current.z));
      const dx = nextX - camera.position.x;
      const dz = nextZ - camera.position.z;

      camera.position.x += dx;
      camera.position.z += dz;
      orbitRef.current.target.x += dx;
      orbitRef.current.target.z += dz;
      orbitRef.current.update();
    }
  });

  return (
    <>
      <XROrigin ref={originRef} position={[0, 0, 4.2]} />
      {!session && (
        <OrbitControls ref={orbitRef} target={[0, 1, -1]} maxPolarAngle={Math.PI / 2 - 0.05} />
      )}
    </>
  );
}
