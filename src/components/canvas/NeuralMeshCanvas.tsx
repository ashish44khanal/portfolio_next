"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/ui/ThemeProvider";

function TopologyField({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { particlePositions, linePositions } = useMemo(() => {
    const cols = 22;
    const rows = 14;
    const spacingX = 0.82;
    const spacingY = 0.72;
    const pts: number[] = [];
    const lines: number[] = [];

    const grid: [number, number, number][][] = [];
    for (let r = 0; r < rows; r++) {
      const rowArr: [number, number, number][] = [];
      for (let c = 0; c < cols; c++) {
        const x = (c - cols / 2) * spacingX;
        const y = (r - rows / 2) * spacingY;
        const wave = Math.sin(c * 0.42) * Math.cos(r * 0.5) * 0.55;
        const z = wave;
        rowArr.push([x, y, z]);
        pts.push(x, y, z);
      }
      grid.push(rowArr);
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p = grid[r][c];
        if (c + 1 < cols) {
          const right = grid[r][c + 1];
          lines.push(p[0], p[1], p[2], right[0], right[1], right[2]);
        }
        if (r + 1 < rows) {
          const down = grid[r + 1][c];
          lines.push(p[0], p[1], p[2], down[0], down[1], down[2]);
        }
      }
    }

    return {
      particlePositions: new Float32Array(pts),
      linePositions: new Float32Array(lines),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotX = -0.52 + state.pointer.y * 0.09;
      const targetRotY = state.pointer.x * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 3
      );
    }

    if (pointsRef.current) {
      pointsRef.current.position.y = Math.sin(t * 0.45) * 0.08;
    }
  });

  const lineColor = isDark ? "#38bdf8" : "#0369a1";
  const pointColor = isDark ? "#34d399" : "#047857";

  return (
    <group ref={groupRef} position={[1.1, -0.35, -1.6]} rotation={[-0.52, 0, 0.12]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={lineColor}
          transparent
          opacity={isDark ? 0.14 : 0.12}
        />
      </lineSegments>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={pointColor}
          size={0.055}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.52 : 0.45}
        />
      </points>
    </group>
  );
}

export default function NeuralMeshCanvas() {
  const { resolved } = useTheme();
  const isDark = resolved === "dark";

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <TopologyField isDark={isDark} />
    </Canvas>
  );
}
