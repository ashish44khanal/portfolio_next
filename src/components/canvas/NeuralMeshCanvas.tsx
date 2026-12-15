"use client";

import React, { useEffect, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  IcosahedronGeometry,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { useTheme } from "@/components/ui/ThemeProvider";

const LINE_VERTEX_SHADER = `
  uniform float uTime;
  void main() {
    vec3 pos = position;
    pos.z = sin(pos.x * 0.55 + uTime * 1.15) * cos(pos.y * 0.72 - uTime * 0.85) * 0.45;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const LINE_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`;

const POINT_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPointSize;
  void main() {
    vec3 pos = position;
    pos.z = sin(pos.x * 0.55 + uTime * 1.15) * cos(pos.y * 0.72 - uTime * 0.85) * 0.45;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uPointSize * (6.2 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const POINT_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.15, dist) * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export default function NeuralMeshCanvas({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolved } = useTheme();
  const isDark = resolved === "dark";
  const themeRef = useRef(isDark);
  const activeRef = useRef(active);

  themeRef.current = isDark;
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const scene = new Scene();
    const camera = new PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const cols = 22;
    const rows = 14;
    const spacingX = 0.78;
    const spacingY = 0.68;
    const ptArr = new Float32Array(cols * rows * 3);
    const segments: number[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - cols / 2) * spacingX;
        const y = (r - rows / 2) * spacingY;
        const idx = (r * cols + c) * 3;
        ptArr[idx] = x;
        ptArr[idx + 1] = y;
        ptArr[idx + 2] = 0;
      }
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 3;
        const x = ptArr[i];
        const y = ptArr[i + 1];
        if (c + 1 < cols) {
          const j = i + 3;
          segments.push(x, y, 0, ptArr[j], ptArr[j + 1], 0);
        }
        if (r + 1 < rows) {
          const k = i + cols * 3;
          segments.push(x, y, 0, ptArr[k], ptArr[k + 1], 0);
        }
      }
    }

    const pointGeo = new BufferGeometry();
    pointGeo.setAttribute("position", new BufferAttribute(ptArr, 3));

    const lineGeo = new BufferGeometry();
    lineGeo.setAttribute("position", new BufferAttribute(new Float32Array(segments), 3));

    const primaryHex = themeRef.current ? "#38bdf8" : "#0369a1";
    const secondaryHex = themeRef.current ? "#34d399" : "#047857";

    const lineMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new Color(primaryHex) },
        uOpacity: { value: themeRef.current ? 0.16 : 0.13 },
      },
      vertexShader: LINE_VERTEX_SHADER,
      fragmentShader: LINE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const pointMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new Color(secondaryHex) },
        uOpacity: { value: themeRef.current ? 0.65 : 0.52 },
        uPointSize: { value: 5.5 * Math.min(window.devicePixelRatio || 1, 1.5) },
      },
      vertexShader: POINT_VERTEX_SHADER,
      fragmentShader: POINT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const latticeGroup = new Group();
    latticeGroup.position.set(1.1, -0.55, -2.0);
    latticeGroup.rotation.set(-0.5, 0, 0.1);
    latticeGroup.add(new LineSegments(lineGeo, lineMat));
    latticeGroup.add(new Points(pointGeo, pointMat));
    scene.add(latticeGroup);

    // Geodesic wireframe core + orbital rings
    const coreGeo = new IcosahedronGeometry(1.05, 1);
    const coreMat = new MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: themeRef.current ? 0.22 : 0.18,
    });
    const coreMesh = new Mesh(coreGeo, coreMat);

    const ring1Geo = new TorusGeometry(1.55, 0.012, 8, 72);
    const ring1Mat = new MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: themeRef.current ? 0.28 : 0.22,
    });
    const ring1 = new Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(1.1, 0.4, 0);

    const ring2Geo = new TorusGeometry(1.88, 0.01, 8, 72);
    const ring2Mat = new MeshBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: themeRef.current ? 0.22 : 0.18,
    });
    const ring2 = new Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-0.85, 0.6, 0.4);

    const coreGroup = new Group();
    coreGroup.position.set(2.75, 0.5, -1.1);
    coreGroup.add(coreMesh, ring1, ring2);
    scene.add(coreGroup);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth || 1;
      const h = parent.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!activeRef.current || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Sync theme colors reactively
      const dark = themeRef.current;
      const pHex = dark ? "#38bdf8" : "#0369a1";
      const sHex = dark ? "#34d399" : "#047857";
      lineMat.uniforms.uTime.value = elapsed;
      lineMat.uniforms.uColor.value.set(pHex);
      lineMat.uniforms.uOpacity.value = dark ? 0.16 : 0.13;
      pointMat.uniforms.uTime.value = elapsed;
      pointMat.uniforms.uColor.value.set(sHex);
      pointMat.uniforms.uOpacity.value = dark ? 0.65 : 0.52;
      coreMat.color.set(pHex);
      coreMat.opacity = dark ? 0.22 : 0.18;
      ring1Mat.color.set(pHex);
      ring1Mat.opacity = dark ? 0.28 : 0.22;
      ring2Mat.color.set(sHex);
      ring2Mat.opacity = dark ? 0.22 : 0.18;

      const scrollProgress = Math.min(window.scrollY / 900, 1);
      const targetRotX = -0.5 + pointer.y * 0.1 + scrollProgress * 0.18;
      const targetRotY = pointer.x * 0.14 - scrollProgress * 0.22;
      latticeGroup.rotation.x = MathUtils.lerp(latticeGroup.rotation.x, targetRotX, dt * 3.2);
      latticeGroup.rotation.y = MathUtils.lerp(latticeGroup.rotation.y, targetRotY, dt * 3.2);

      coreGroup.rotation.y += dt * 0.24;
      coreGroup.rotation.x += dt * 0.11;
      coreGroup.position.y = 0.5 + Math.sin(elapsed * 0.9) * 0.14;
      ring1.rotation.z += dt * 0.28;
      ring2.rotation.z -= dt * 0.2;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      pointGeo.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      pointMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none block h-full w-full"
    />
  );
}
