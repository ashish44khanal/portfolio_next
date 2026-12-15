"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ui/ThemeProvider";

function TopologyField({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const lineGeomRef = useRef<THREE.BufferGeometry>(null);
  const coreRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const cols = 22;
  const rows = 14;

  const { baseCoords, particlePositions, linePositions } = useMemo(() => {
    const spacingX = 0.78;
    const spacingY = 0.68;
    const base: [number, number][] = [];
    const pts = new Float32Array(cols * rows * 3);
    const segments: number[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - cols / 2) * spacingX;
        const y = (r - rows / 2) * spacingY;
        const idx = (r * cols + c) * 3;
        base.push([x, y]);
        pts[idx] = x;
        pts[idx + 1] = y;
        pts[idx + 2] = Math.sin(c * 0.45) * Math.cos(r * 0.5) * 0.48;
      }
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const [x, y] = base[i];
        const z = pts[i * 3 + 2];
        if (c + 1 < cols) {
          const j = i + 1;
          segments.push(x, y, z, base[j][0], base[j][1], pts[j * 3 + 2]);
        }
        if (r + 1 < rows) {
          const k = i + cols;
          segments.push(x, y, z, base[k][0], base[k][1], pts[k * 3 + 2]);
        }
      }
    }

    return {
      baseCoords: base,
      particlePositions: pts,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scrollProgress =
      typeof window !== "undefined" ? Math.min(window.scrollY / 900, 1) : 0;

    // Gentle cursor + scroll parallax on the entire topological stage
    if (groupRef.current) {
      const targetRotX = -0.5 + state.pointer.y * 0.1 + scrollProgress * 0.18;
      const targetRotY = state.pointer.x * 0.14 - scrollProgress * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3.2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 3.2
      );
    }

    // Real-time wave animation on lattice points
    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < baseCoords.length; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        arr[i * 3 + 2] =
          Math.sin(c * 0.42 + t * 1.15) * Math.cos(r * 0.48 - t * 0.85) * 0.46;
      }
      attr.needsUpdate = true;
    }

    // Sync wave vertices onto wireframe lines without allocations
    if (lineGeomRef.current && pointsRef.current) {
      const ptArr = (
        pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
      ).array as Float32Array;
      const lineAttr = lineGeomRef.current.attributes
        .position as THREE.BufferAttribute;
      const lineArr = lineAttr.array as Float32Array;
      let ptr = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 3;
          if (c + 1 < cols) {
            const j = i + 3;
            lineArr[ptr++] = ptArr[i];
            lineArr[ptr++] = ptArr[i + 1];
            lineArr[ptr++] = ptArr[i + 2];
            lineArr[ptr++] = ptArr[j];
            lineArr[ptr++] = ptArr[j + 1];
            lineArr[ptr++] = ptArr[j + 2];
          }
          if (r + 1 < rows) {
            const k = i + cols * 3;
            lineArr[ptr++] = ptArr[i];
            lineArr[ptr++] = ptArr[i + 1];
            lineArr[ptr++] = ptArr[i + 2];
            lineArr[ptr++] = ptArr[k];
            lineArr[ptr++] = ptArr[k + 1];
            lineArr[ptr++] = ptArr[k + 2];
          }
        }
      }
      lineAttr.needsUpdate = true;
    }

    // Architectural geodesic core + orbital rings
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.24;
      coreRef.current.rotation.x += dt * 0.11;
      coreRef.current.position.y = 0.5 + Math.sin(t * 0.9) * 0.14;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.28;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.2;
    }
  });

  const primaryColor = isDark ? "#38bdf8" : "#0369a1";
  const secondaryColor = isDark ? "#34d399" : "#047857";

  return (
    <group>
      {/* Undulating Data Lattice */}
      <group ref={groupRef} position={[1.1, -0.55, -2.0]} rotation={[-0.5, 0, 0.1]}>
        <lineSegments>
          <bufferGeometry ref={lineGeomRef}>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color={primaryColor}
            transparent
            opacity={isDark ? 0.16 : 0.13}
          />
        </lineSegments>

        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color={secondaryColor}
            size={0.065}
            sizeAttenuation
            transparent
            opacity={isDark ? 0.62 : 0.5}
          />
        </points>
      </group>

      {/* Geodesic Core + Orbital Rings */}
      <group ref={coreRef} position={[2.75, 0.5, -1.1]}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial
            color={primaryColor}
            wireframe
            transparent
            opacity={isDark ? 0.22 : 0.18}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[1.1, 0.4, 0]}>
          <torusGeometry args={[1.55, 0.012, 8, 72]} />
          <meshBasicMaterial
            color={primaryColor}
            transparent
            opacity={isDark ? 0.28 : 0.22}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-0.85, 0.6, 0.4]}>
          <torusGeometry args={[1.88, 0.01, 8, 72]} />
          <meshBasicMaterial
            color={secondaryColor}
            transparent
            opacity={isDark ? 0.22 : 0.18}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function NeuralMeshCanvas({ active = true }: { active?: boolean }) {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <TopologyField isDark={isDark} />
    </Canvas>
  );
}
