import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function latLonToVector3(lat, lon, radius = 1) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createHeroParticles(count = 150) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color('#ffffff'),
    new THREE.Color('#f87171'),
    new THREE.Color('#fbbf24'),
    new THREE.Color('#94a3b8'),
  ];

  for (let i = 0; i < count; i += 1) {
    const t = i * 2.399963229728653;
    const radius = 2.1 + ((i * 73) % 100) * 0.09;
    positions[i * 3] = Math.cos(t) * radius;
    positions[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * 6.8;
    positions[i * 3 + 2] = -1.3 - ((i * 53) % 100) * 0.08;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return { positions, colors };
}

const GLOBE_ROUTES = [
  { from: [9.78, 76.48], to: [25.2, 55.27], color: '#fbbf24' }, // Kerala -> Dubai
  { from: [9.78, 76.48], to: [28.61, 77.2], color: '#f87171' }, // Kerala -> Delhi
  { from: [9.78, 76.48], to: [1.35, 103.82], color: '#fbbf24' }, // Kerala -> Singapore
  { from: [9.78, 76.48], to: [51.5, -0.12], color: '#f87171' }, // Kerala -> London
  { from: [9.78, 76.48], to: [4.17, 73.5], color: '#ffffff' }, // Kerala -> Maldives
  { from: [9.78, 76.48], to: [12.97, 77.59], color: '#ef4444' }, // Kerala -> Bengaluru
];

function HeroWorld({ pointerRef, dragOffsetRef, scrollProgressRef, isMobile }) {
  const terrainRef = useRef(null);
  const redWaveRef = useRef(null);
  const globeGroupRef = useRef(null);
  const ringsRef = useRef(null);
  const pointsRef = useRef(null);
  const pulseRefs = useRef([]);

  const terrainGeometry = useMemo(() => {
    const segX = isMobile ? 28 : 46;
    const segY = isMobile ? 16 : 26;
    const geom = new THREE.PlaneGeometry(24, 14, segX, segY);
    geom.userData.basePositions = new Float32Array(geom.attributes.position.array);
    return geom;
  }, [isMobile]);

  const particleData = useMemo(
    () => createHeroParticles(isMobile ? 70 : 155),
    [isMobile]
  );

  const globeRadius = 1.65;

  const flightArcs = useMemo(() => {
    return GLOBE_ROUTES.map((route, idx) => {
      const start = latLonToVector3(route.from[0], route.from[1], globeRadius * 1.015);
      const end = latLonToVector3(route.to[0], route.to[1], globeRadius * 1.015);
      const dist = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(globeRadius + Math.min(0.55, Math.max(0.14, dist * 0.28)));
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const tubeGeom = new THREE.TubeGeometry(curve, 36, 0.009, 6, false);
      return {
        curve,
        tubeGeom,
        end,
        color: route.color,
        speed: 0.24 + (idx % 3) * 0.07,
        phase: idx * 0.17,
      };
    });
  }, []);

  const atmosShaderArgs = useMemo(
    () => ({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        glowColor: { value: new THREE.Color('#ef4444') },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.64 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
          gl_FragColor = vec4(glowColor, 1.0) * intensity * 0.45;
        }
      `,
    }),
    []
  );

  useEffect(() => {
    return () => {
      terrainGeometry.dispose();
      flightArcs.forEach((arc) => arc.tubeGeom.dispose());
    };
  }, [terrainGeometry, flightArcs]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const sp = scrollProgressRef.current;

    // Gentle camera parallax + smooth zoom-out as user scrolls past hero
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, px * 0.65, dt * 2.5);
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.55 + py * 0.35 - sp * 0.3,
      dt * 2.5
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      5.2 + sp * 1.45,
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

    // Rotate 3D Earth globe smoothly + respond to subtle drag & pointer tilt
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y =
        -2.25 + t * 0.09 + dragOffsetRef.current.x + px * 0.22;
      globeGroupRef.current.rotation.x = THREE.MathUtils.clamp(
        0.24 + dragOffsetRef.current.y - py * 0.14,
        -0.55,
        0.65
      );
      dragOffsetRef.current.x *= 0.992;
      dragOffsetRef.current.y *= 0.96;
    }

    // Animate flight pulses along orbital arcs
    flightArcs.forEach((arc, idx) => {
      const pulse = pulseRefs.current[idx];
      if (pulse) {
        const u = (t * arc.speed + arc.phase) % 1;
        pulse.position.copy(arc.curve.getPointAt(u));
      }
    });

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
      <ambientLight intensity={0.5} />
      <pointLight position={[3.5, 2.2, 2]} intensity={3.2} color="#ef4444" distance={14} />
      <pointLight position={[-4, 3, 1]} intensity={1.8} color="#f8fafc" distance={14} />

      {/* Topographic highland contour grid */}
      <mesh
        ref={terrainRef}
        geometry={terrainGeometry}
        rotation={[-Math.PI / 2.25, 0, 0]}
        position={[0, -2.05, -2.2]}
      >
        <meshBasicMaterial color="#64748b" wireframe transparent opacity={0.2} />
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

      {/* 3D Rotating Earth Globe & Flight-Path Arcs + Orbital Rings */}
      <group position={[2.25, 0.2, -2.75]}>
        <group ref={globeGroupRef}>
          {/* Core Obsidian Ocean Sphere */}
          <mesh>
            <sphereGeometry args={[globeRadius, 32, 32]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#1e293b"
              emissiveIntensity={0.25}
              roughness={0.5}
              metalness={0.35}
              transparent
              opacity={0.72}
            />
          </mesh>

          {/* Editorial Cartography Wireframe Latitude/Longitude Grid */}
          <mesh>
            <sphereGeometry args={[globeRadius * 1.005, 24, 16]} />
            <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.16} />
          </mesh>

          {/* Atmospheric Glow Shader */}
          <mesh>
            <sphereGeometry args={[globeRadius * 1.16, 32, 32]} />
            <shaderMaterial args={[atmosShaderArgs]} />
          </mesh>

          {/* Curved Flight-Path Arcs & Traveling Light Pulses */}
          {flightArcs.map((arc, idx) => (
            <group key={idx}>
              <mesh geometry={arc.tubeGeom}>
                <meshBasicMaterial color={arc.color} transparent opacity={0.45} />
              </mesh>
              <mesh
                ref={(el) => {
                  pulseRefs.current[idx] = el;
                }}
              >
                <sphereGeometry args={[0.032, 10, 10]} />
                <meshBasicMaterial color="#fef08a" />
              </mesh>
              <mesh position={arc.end}>
                <sphereGeometry args={[0.038, 10, 10]} />
                <meshBasicMaterial color={arc.color} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Architectural 3D Orbital Rings */}
        <group ref={ringsRef} rotation={[0.45, -0.35, 0]}>
          <mesh>
            <torusGeometry args={[2.55, 0.018, 16, 120]} />
            <meshStandardMaterial
              color="#e2e8f0"
              emissive="#475569"
              emissiveIntensity={0.3}
              transparent
              opacity={0.3}
            />
          </mesh>
          <mesh rotation={[0.38, 0.45, 0]}>
            <torusGeometry args={[2.08, 0.014, 16, 100]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#dc2626"
              emissiveIntensity={0.45}
              transparent
              opacity={0.28}
            />
          </mesh>
        </group>
      </group>

      {/* Atmospheric drifting depth particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particleData.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleData.colors, 3]} />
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
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e) => {
      // Only respond when dragging empty decorative backdrop, never blocking interactive UI
      if (e.target?.closest?.('a, button, input, select, textarea, form, label')) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;

      if (dragging) {
        dragOffsetRef.current.x += (e.clientX - lastX) * 0.005;
        dragOffsetRef.current.y += (e.clientY - lastY) * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onScroll = () => {
      const h = Math.max(window.innerHeight * 0.85, 560);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    onScroll();

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-85" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.55, 5.2], fov: 46 }}
      >
        <HeroWorld
          pointerRef={pointerRef}
          dragOffsetRef={dragOffsetRef}
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
