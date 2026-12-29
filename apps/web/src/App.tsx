import { Canvas } from '@react-three/fiber';
import { createXRStore, XR } from '@react-three/xr';
import { ClassroomScene } from './scene/ClassroomScene';

const xrStore = createXRStore();

export function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#020617' }}>
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          zIndex: 10,
          display: 'flex',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <button
          onClick={() => xrStore.enterVR()}
          style={{
            padding: '10px 16px',
            borderRadius: 8,
            border: 'none',
            background: '#0284c7',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Entrar en VR (Meta Quest 2)
        </button>
        <span style={{ color: '#cbd5e1', fontSize: 13 }}>
          Arrastra para rotar · Rueda para zoom
        </span>
      </div>

      <Canvas shadows camera={{ position: [0, 3.2, 6.5], fov: 55 }}>
        <XR store={xrStore}>
          <ClassroomScene />
        </XR>
      </Canvas>
    </div>
  );
}

export default App;
