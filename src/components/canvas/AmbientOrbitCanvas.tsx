"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ui/ThemeProvider";

function OrbitSphere({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const count = 160;
    const arr = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const scale = 1.65;
      arr[i * 3] = Math.cos(theta) * radius * scale;
      arr[i * 3 + 1] = y * scale;
      arr[i * 3 + 2] = Math.sin(theta) * radius * scale;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.2;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.25,
        dt * 3
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.26;
    }
  });

  const primary = isDark ? "#38bdf8" : "#0369a1";
  const secondary = isDark ? "#34d399" : "#047857";

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh>
        <octahedronGeometry args={[1.25, 2]} />
        <meshBasicMaterial
          color={primary}
          wireframe
          transparent
          opacity={isDark ? 0.16 : 0.14}
        />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={secondary}
          size={0.05}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.72 : 0.55}
        />
      </points>
      <mesh ref={ringRef} rotation={[1.25, 0.3, 0]}>
        <torusGeometry args={[2.05, 0.012, 8, 80]} />
        <meshBasicMaterial
          color={primary}
          transparent
          opacity={isDark ? 0.25 : 0.2}
        />
      </mesh>
    </group>
  );
}

export default function AmbientOrbitCanvas({ active = true }: { active?: boolean }) {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 44 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <OrbitSphere isDark={isDark} />
    </Canvas>
  );
}
