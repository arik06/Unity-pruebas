type DeskProps = {
  position: [number, number, number];
  rotationY?: number;
};

export function Desk({ position, rotationY = 0 }: DeskProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Tablero */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.06, 0.85]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>

      {/* Patas */}
      {[
        [-0.8, 0.37, -0.35],
        [0.8, 0.37, -0.35],
        [-0.8, 0.37, 0.35],
        [0.8, 0.37, 0.35],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <boxGeometry args={[0.06, 0.74, 0.06]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}

      {/* Base del monitor */}
      <mesh position={[0, 0.88, -0.22]} castShadow>
        <boxGeometry args={[0.12, 0.2, 0.08]} />
        <meshStandardMaterial color="#1f2937" metalness={0.5} />
      </mesh>

      {/* Monitor */}
      <mesh position={[0, 1.18, -0.2]} castShadow>
        <boxGeometry args={[0.85, 0.48, 0.04]} />
        <meshStandardMaterial color="#020617" />
      </mesh>

      {/* Pantalla encendida */}
      <mesh position={[0, 1.18, -0.178]}>
        <planeGeometry args={[0.78, 0.42]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={0.45} />
      </mesh>

      {/* Teclado */}
      <mesh position={[0, 0.79, 0.14]} castShadow>
        <boxGeometry args={[0.5, 0.025, 0.16]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
    </group>
  );
}
