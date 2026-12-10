import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function CoachModel({ angleRef, speedRef }) {
  const coachGroupRef = useRef(null);
  const wheelRefs = useRef([]);
  const currentYawRef = useRef(-Math.PI / 2);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetYaw = angleRef.current;

    // Shortest-angle angular interpolation prevents 360-degree flips across -PI/+PI
    const diff = Math.atan2(
      Math.sin(targetYaw - currentYawRef.current),
      Math.cos(targetYaw - currentYawRef.current)
    );
    currentYawRef.current += diff * Math.min(1, dt * 10);

    if (coachGroupRef.current) {
      coachGroupRef.current.rotation.z = currentYawRef.current;
      coachGroupRef.current.position.z = Math.sin(state.clock.elapsedTime * 3.2) * 0.015;
    }

    const wheelSpin = Math.abs(speedRef.current) * 0.018 + dt * 1.1;
    wheelRefs.current.forEach((wheel) => {
      if (wheel) wheel.rotation.y -= wheelSpin;
    });
  });

  return (
    <>
      <ambientLight intensity={1.35} color="#ffffff" />
      <directionalLight position={[3, 4, 6]} intensity={1.55} color="#fffaf0" />
      <directionalLight position={[-4, -2, 4]} intensity={0.7} color="#e0f2fe" />

      <group ref={coachGroupRef} scale={0.95}>
        {/* Ground shadow */}
        <mesh position={[0, 0, -0.16]} scale={[1.38, 0.68, 1]}>
          <circleGeometry args={[0.45, 24]} />
          <meshBasicMaterial color="#475569" transparent opacity={0.28} />
        </mesh>

        {/* White lower chassis */}
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[1.08, 0.44, 0.24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.22} metalness={0.1} />
        </mesh>

        {/* Tapered front hood */}
        <mesh position={[0.56, 0, 0.01]}>
          <boxGeometry args={[0.22, 0.41, 0.16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.24} metalness={0.12} />
        </mesh>

        {/* High-roof white cabin */}
        <mesh position={[-0.08, 0, 0.23]}>
          <boxGeometry args={[0.88, 0.39, 0.16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.08} />
        </mesh>

        {/* Rooftop streamlined AC pod */}
        <mesh position={[-0.06, 0, 0.335]}>
          <boxGeometry args={[0.46, 0.24, 0.055]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.22} />
        </mesh>
        <mesh position={[-0.06, 0, 0.365]}>
          <boxGeometry args={[0.32, 0.14, 0.015]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.35} metalness={0.3} />
        </mesh>

        {/* Wrap-around windshield & side tinted windows */}
        <mesh position={[0.42, 0, 0.18]} rotation={[0, 0.42, 0]}>
          <boxGeometry args={[0.16, 0.36, 0.16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.12} metalness={0.55} />
        </mesh>
        <mesh position={[-0.08, 0, 0.15]}>
          <boxGeometry args={[0.8, 0.452, 0.11]} />
          <meshStandardMaterial color="#1e293b" roughness={0.15} metalness={0.45} />
        </mesh>

        {/* Signature D-LIGHT crimson side stripes */}
        <mesh position={[-0.05, 0.224, 0.02]}>
          <boxGeometry args={[0.96, 0.012, 0.045]} />
          <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[-0.05, -0.224, 0.02]}>
          <boxGeometry args={[0.96, 0.012, 0.045]} />
          <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.25} />
        </mesh>

        {/* Front grille & headlights */}
        <mesh position={[0.674, 0, 0.0]}>
          <boxGeometry args={[0.02, 0.22, 0.09]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.5} />
        </mesh>
        <mesh position={[0.682, 0, 0.03]}>
          <boxGeometry args={[0.015, 0.09, 0.025]} />
          <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0.668, 0.15, -0.01]}>
          <boxGeometry args={[0.025, 0.065, 0.045]} />
          <meshBasicMaterial color="#fef08a" />
        </mesh>
        <mesh position={[0.668, -0.15, -0.01]}>
          <boxGeometry args={[0.025, 0.065, 0.045]} />
          <meshBasicMaterial color="#fef08a" />
        </mesh>

        {/* Rear brake lights */}
        <mesh position={[-0.545, 0.15, 0.02]}>
          <boxGeometry args={[0.02, 0.06, 0.055]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
        <mesh position={[-0.545, -0.15, 0.02]}>
          <boxGeometry args={[0.02, 0.06, 0.055]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>

        {/* 4 Rolling wheels */}
        {[
          [0.36, 0.215, -0.065],
          [0.36, -0.215, -0.065],
          [-0.3, 0.215, -0.065],
          [-0.3, -0.215, -0.065],
        ].map((wPos, idx) => (
          <group
            key={idx}
            position={wPos}
            ref={(el) => {
              wheelRefs.current[idx] = el;
            }}
          >
            <mesh>
              <cylinderGeometry args={[0.095, 0.095, 0.06, 18]} />
              <meshStandardMaterial color="#1e293b" roughness={0.8} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.052, 0.052, 0.066, 14]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.25} metalness={0.6} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.085, 0.068, 0.016]} />
              <meshStandardMaterial color="#64748b" />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export default function TravellerCoachSprite({ angleRef, speedRef }) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, -0.58, 2.35], fov: 36 }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <CoachModel angleRef={angleRef} speedRef={speedRef} />
    </Canvas>
  );
}
