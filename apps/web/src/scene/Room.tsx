export function Room() {
  return (
    <group>
      {/* Luces */}
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} castShadow />
      <pointLight position={[-4, 3, -3]} intensity={0.6} color="#60a5fa" />

      {/* Piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      <gridHelper args={[16, 16, '#334155', '#0f172a']} position={[0, 0.01, 0]} />

      {/* Pared trasera */}
      <mesh position={[0, 2.2, -6]}>
        <boxGeometry args={[16, 4.4, 0.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>

      {/* Pared izquierda */}
      <mesh position={[-8, 2.2, 0]}>
        <boxGeometry args={[0.2, 4.4, 12]} />
        <meshStandardMaterial color="#111827" roughness={0.9} />
      </mesh>

      {/* Pared derecha */}
      <mesh position={[8, 2.2, 0]}>
        <boxGeometry args={[0.2, 4.4, 12]} />
        <meshStandardMaterial color="#111827" roughness={0.9} />
      </mesh>
    </group>
  );
}
