import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { MeshStandardMaterial } from 'three';

type ServerRackProps = {
  position: [number, number, number];
};

const SLOTS = [0.4, 0.65, 0.9, 1.15, 1.4, 1.65, 1.9];

export function ServerRack({ position }: ServerRackProps) {
  const ledRefs = useRef<(MeshStandardMaterial | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ledRefs.current.forEach((mat, i) => {
      if (!mat) return;
      const pulse = Math.sin(t * (2 + i * 0.7) + i) > 0.15;
      mat.emissiveIntensity = pulse ? 2.2 : 0.2;
    });
  });

  return (
    <group position={position}>
      {/* Gabinete */}
      <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 2.3, 0.85]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Módulos de servidores + LEDs */}
      {SLOTS.map((y, i) => (
        <group key={y} position={[0, y, 0.435]}>
          <mesh>
            <boxGeometry args={[0.78, 0.18, 0.02]} />
            <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0.3, 0, 0.015]}>
            <boxGeometry args={[0.04, 0.04, 0.01]} />
            <meshStandardMaterial
              ref={(el) => {
                ledRefs.current[i] = el;
              }}
              color={i % 3 === 0 ? '#38bdf8' : '#22c55e'}
              emissive={i % 3 === 0 ? '#38bdf8' : '#22c55e'}
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
