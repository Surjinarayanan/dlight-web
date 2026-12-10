import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createHeroParticles(count = 130) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color('#ffffff'),
    new THREE.Color('#f87171'),
    new THREE.Color('#fbbf24'),
    new THREE.Color('#94a3b8'),
  ];

  // Deterministic pseudo-random distribution keeps React renders pure
  for (let i = 0; i < count; i += 1) {
    const t = i * 2.399963229728653;
    const radius = 2.2 + ((i * 73) % 100) * 0.085;
    positions[i * 3] = Math.cos(t) * radius;
    positions[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * 6.5;
    positions[i * 3 + 2] = -1.5 - ((i * 53) % 100) * 0.075;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return { positions, colors };
}

function HeroWorld({ pointerRef }) {
  const terrainRef = useRef(null);
  const redWaveRef = useRef(null);
  const ringsRef = useRef(null);
  const pointsRef = useRef(null);

  const terrainGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(24, 14, 46, 26);
    geom.userData.basePositions = new Float32Array(geom.attributes.position.array);
    return geom;
  }, []);

  const particleData = useMemo(() => createHeroParticles(130), []);

  useEffect(() => {
    return () => {
      terrainGeometry.dispose();
    };
  }, [terrainGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Gentle camera parallax
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, px * 0.65, dt * 2.5);
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.55 + py * 0.35,
      dt * 2.5
    );
    state.camera.lookAt(0, -0.2, -1.5);

    // Undulating Kerala mountain contour wave
    const mesh = terrainRef.current;
    if (mesh) {
      const posAttr = mesh.geometry.attributes.position;
      const base = mesh.geometry.userData.basePositions;
      for (let i = 0; i < posAttr.count; i += 1) {
        const ix = i * 3;
        const bx = base[ix];
        const by = base[ix + 1];
        const elevation =
          Math.sin(bx * 0.35 + t * 0.55) * 0.38 +
          Math.cos(by * 0.45 - t * 0.42) * 0.32 +
          Math.sin((bx + by) * 0.25 + t * 0.3) * 0.18;
        posAttr.array[ix + 2] = elevation;
      }
      posAttr.needsUpdate = true;
    }

    if (redWaveRef.current) {
      redWaveRef.current.rotation.z = Math.sin(t * 0.18) * 0.06;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z += dt * 0.09;
      ringsRef.current.rotation.y = Math.sin(t * 0.28) * 0.18 + px * 0.12;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.03;
      pointsRef.current.position.y = Math.sin(t * 0.35) * 0.14;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#0a0a0c', 5.5, 16]} />
      <ambientLight intensity={0.45} />
      <pointLight position={[3.5, 2.2, 2]} intensity={3.2} color="#ef4444" distance={14} />
      <pointLight position={[-4, 3, 1]} intensity={1.8} color="#f8fafc" distance={14} />

      {/* Topographic highland contour grid */}
      <mesh
        ref={terrainRef}
        geometry={terrainGeometry}
        rotation={[-Math.PI / 2.25, 0, 0]}
        position={[0, -2.05, -2.2]}
      >
        <meshBasicMaterial color="#64748b" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Secondary crimson accent horizon wireframe */}
      <mesh
        ref={redWaveRef}
        rotation={[-Math.PI / 2.25, 0, 0]}
        position={[0.6, -2.18, -2.8]}
      >
        <planeGeometry args={[20, 12, 22, 14]} />
        <meshBasicMaterial color="#dc2626" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Subtle architectural 3D showroom rings */}
      <group ref={ringsRef} position={[2.25, 0.15, -2.6]} rotation={[0.45, -0.35, 0]}>
        <mesh>
          <torusGeometry args={[2.55, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#475569"
            emissiveIntensity={0.3}
            transparent
            opacity={0.32}
          />
        </mesh>
        <mesh rotation={[0.38, 0.45, 0]}>
          <torusGeometry args={[2.05, 0.014, 16, 100]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#dc2626"
            emissiveIntensity={0.45}
            transparent
            opacity={0.28}
          />
        </mesh>
      </group>

      {/* Atmospheric drifting depth particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleData.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleData.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.048}
          vertexColors
          transparent
          opacity={0.68}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export default function HeroScene3D() {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-85" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.55, 5.2], fov: 46 }}
      >
        <HeroWorld pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}

