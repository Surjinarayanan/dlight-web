import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function CoachModel({ angleRef, speedRef, bankRef }) {
  const coachGroupRef = useRef(null);
  const bodyTiltRef = useRef(null);
  const wheelRefs = useRef([]);
  const brakeLightRefs = useRef([]);
  const headlightBeamMatRef = useRef(null);
  const currentYawRef = useRef(-Math.PI / 2);
  const currentBankRef = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetYaw = angleRef.current;

    // Shortest-angle angular interpolation prevents 360-degree flips across -PI/+PI
    const diff = Math.atan2(
      Math.sin(targetYaw - currentYawRef.current),
      Math.cos(targetYaw - currentYawRef.current)
    );
    currentYawRef.current += diff * Math.min(1, dt * 12);

    // Smooth chassis roll/bank when cornering
    const targetBank = Math.max(-0.24, Math.min(0.24, bankRef?.current ?? 0));
    currentBankRef.current += (targetBank - currentBankRef.current) * Math.min(1, dt * 10);

    const speed = Math.abs(speedRef.current);

    if (coachGroupRef.current) {
      coachGroupRef.current.rotation.z = currentYawRef.current;
      coachGroupRef.current.position.z = Math.sin(state.clock.elapsedTime * 3.4) * 0.01;
    }

    if (bodyTiltRef.current) {
      // Lean slightly into turns (rotation around local X longitudinal axis)
      // and slight nose pitch during rapid acceleration
      bodyTiltRef.current.rotation.x = currentBankRef.current;
      bodyTiltRef.current.rotation.y = Math.min(0.06, speed * 0.0022);
    }

    // Spin wheels proportionally to real travel velocity along the path
    const wheelSpin = speed * 0.028 + dt * 0.6;
    wheelRefs.current.forEach((wheel) => {
      if (wheel) wheel.rotation.y -= wheelSpin;
    });

    // Subtle headlight intensity boost when cruising, soft brake glow when decelerating
    if (headlightBeamMatRef.current) {
      const beamOpacity = Math.min(0.14, 0.06 + speed * 0.0025);
      headlightBeamMatRef.current.opacity +=
        (beamOpacity - headlightBeamMatRef.current.opacity) * Math.min(1, dt * 8);
    }

    const isBraking = speed > 0.12 && speed < 2.2;
    const targetBrakeColor = isBraking ? '#ff2a2a' : '#dc2626';
    brakeLightRefs.current.forEach((mat) => {
      if (mat) mat.color.set(targetBrakeColor);
    });
  });

  return (
    <>
      <ambientLight intensity={1.45} color="#ffffff" />
      <directionalLight position={[2.5, 3.5, 6]} intensity={1.75} color="#fffaf0" />
      <directionalLight position={[-3.5, -2.5, 4]} intensity={0.85} color="#e0f2fe" />

      {/* Overhead 3/4 isometric presentation keeps roof facing viewer from every heading */}
      <group ref={coachGroupRef} scale={0.78}>
        {/* Grounded contact road shadow */}
        <mesh position={[-0.02, 0, -0.17]} scale={[1.45, 0.72, 1]}>
          <circleGeometry args={[0.48, 28]} />
          <meshBasicMaterial color="#0f172a" transparent opacity={0.22} />
        </mesh>

        {/* Warm glowing LED headlight beam cones projecting ahead */}
        <mesh position={[0.98, 0.15, -0.05]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.2, 0.68, 16, 1, true]} />
          <meshBasicMaterial
            ref={headlightBeamMatRef}
            color="#fde68a"
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0.98, -0.15, -0.05]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.2, 0.68, 16, 1, true]} />
          <meshBasicMaterial
            color="#fde68a"
            transparent
            opacity={0.07}
            depthWrite={false}
          />
        </mesh>

        <group ref={bodyTiltRef}>
          {/* Pearlescent white lower chassis */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[1.14, 0.48, 0.22]} />
            <meshStandardMaterial color="#ffffff" roughness={0.18} metalness={0.12} />
          </mesh>

          {/* Sculpted aerodynamic nose */}
          <mesh position={[0.6, 0, 0.0]}>
            <boxGeometry args={[0.22, 0.44, 0.15]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.14} />
          </mesh>

          {/* High-roof luxury cabin */}
          <mesh position={[-0.07, 0, 0.22]}>
            <boxGeometry args={[0.92, 0.42, 0.15]} />
            <meshStandardMaterial color="#ffffff" roughness={0.16} metalness={0.1} />
          </mesh>

          {/* Panoramic dark roof skylight strips */}
          <mesh position={[0.14, 0, 0.298]}>
            <boxGeometry args={[0.22, 0.26, 0.015]} />
            <meshStandardMaterial color="#0f172a" roughness={0.08} metalness={0.75} />
          </mesh>

          {/* Streamlined rooftop climate pod */}
          <mesh position={[-0.18, 0, 0.315]}>
            <boxGeometry args={[0.42, 0.24, 0.055]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.25} metalness={0.25} />
          </mesh>
          <mesh position={[-0.18, 0, 0.345]}>
            <boxGeometry args={[0.26, 0.14, 0.015]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.2} />
          </mesh>

          {/* Wrap-around panoramic windshield & tinted side windows */}
          <mesh position={[0.45, 0, 0.17]} rotation={[0, 0.44, 0]}>
            <boxGeometry args={[0.17, 0.39, 0.15]} />
            <meshStandardMaterial color="#0f172a" roughness={0.08} metalness={0.7} />
          </mesh>
          <mesh position={[-0.08, 0, 0.14]}>
            <boxGeometry args={[0.84, 0.492, 0.11]} />
            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.62} />
          </mesh>

          {/* Side wing mirrors */}
          <mesh position={[0.46, 0.275, 0.1]}>
            <boxGeometry args={[0.055, 0.05, 0.07]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} />
          </mesh>
          <mesh position={[0.46, -0.275, 0.1]}>
            <boxGeometry args={[0.055, 0.05, 0.07]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} />
          </mesh>

          {/* Signature D-LIGHT crimson side racing stripes */}
          <mesh position={[-0.05, 0.244, 0.02]}>
            <boxGeometry args={[1.02, 0.015, 0.05]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[-0.05, -0.244, 0.02]}>
            <boxGeometry args={[1.02, 0.015, 0.05]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.35} />
          </mesh>

          {/* Front grille, emblem & crisp LED headlights */}
          <mesh position={[0.712, 0, -0.01]}>
            <boxGeometry args={[0.02, 0.23, 0.08]} />
            <meshStandardMaterial color="#1e293b" roughness={0.25} metalness={0.6} />
          </mesh>
          <mesh position={[0.72, 0, 0.02]}>
            <boxGeometry args={[0.016, 0.095, 0.025]} />
            <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0.706, 0.16, -0.015]}>
            <boxGeometry args={[0.028, 0.07, 0.045]} />
            <meshBasicMaterial color="#fef08a" />
          </mesh>
          <mesh position={[0.706, -0.16, -0.015]}>
            <boxGeometry args={[0.028, 0.07, 0.045]} />
            <meshBasicMaterial color="#fef08a" />
          </mesh>

          {/* Rear dynamic brake lights */}
          <mesh position={[-0.576, 0.16, 0.02]}>
            <boxGeometry args={[0.024, 0.075, 0.055]} />
            <meshBasicMaterial
              ref={(el) => {
                brakeLightRefs.current[0] = el;
              }}
              color="#dc2626"
            />
          </mesh>
          <mesh position={[-0.576, -0.16, 0.02]}>
            <boxGeometry args={[0.024, 0.075, 0.055]} />
            <meshBasicMaterial
              ref={(el) => {
                brakeLightRefs.current[1] = el;
              }}
              color="#dc2626"
            />
          </mesh>

          {/* 4 Rolling alloy wheels */}
          {[
            [0.37, 0.245, -0.06],
            [0.37, -0.245, -0.06],
            [-0.31, 0.245, -0.06],
            [-0.31, -0.245, -0.06],
          ].map((wPos, idx) => (
            <group
              key={idx}
              position={wPos}
              ref={(el) => {
                wheelRefs.current[idx] = el;
              }}
            >
              <mesh>
                <cylinderGeometry args={[0.1, 0.1, 0.065, 18]} />
                <meshStandardMaterial color="#0f172a" roughness={0.75} />
              </mesh>
              <mesh>
                <cylinderGeometry args={[0.056, 0.056, 0.07, 14]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.7} />
              </mesh>
              <mesh>
                <boxGeometry args={[0.09, 0.072, 0.018]} />
                <meshStandardMaterial color="#64748b" />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
}

export default function TravellerCoachSprite({ angleRef, speedRef, bankRef }) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 3.15], fov: 38 }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <CoachModel angleRef={angleRef} speedRef={speedRef} bankRef={bankRef} />
    </Canvas>
  );
}
