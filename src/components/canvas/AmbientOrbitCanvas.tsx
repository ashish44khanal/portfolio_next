"use client";

import React, { useEffect, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { useTheme } from "@/components/ui/ThemeProvider";

const POINT_VERTEX = `
  uniform float uPointSize;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uPointSize * (5.2 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const POINT_FRAGMENT = `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.12, d) * uOpacity);
  }
`;

export default function AmbientOrbitCanvas({ active = true }: { active?: boolean }) {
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
    const camera = new PerspectiveCamera(44, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const count = 160;
    const pts = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const scale = 1.65;
      pts[i * 3] = Math.cos(theta) * radius * scale;
      pts[i * 3 + 1] = y * scale;
      pts[i * 3 + 2] = Math.sin(theta) * radius * scale;
    }

    const ptGeo = new BufferGeometry();
    ptGeo.setAttribute("position", new BufferAttribute(pts, 3));

    const primaryHex = themeRef.current ? "#38bdf8" : "#0369a1";
    const secondaryHex = themeRef.current ? "#34d399" : "#047857";

    const ptMat = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color(secondaryHex) },
        uOpacity: { value: themeRef.current ? 0.72 : 0.55 },
        uPointSize: { value: 4.5 * Math.min(window.devicePixelRatio || 1, 1.5) },
      },
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      transparent: true,
      depthWrite: false,
    });

    const octGeo = new OctahedronGeometry(1.25, 2);
    const octMat = new MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: themeRef.current ? 0.16 : 0.14,
    });

    const ringGeo = new TorusGeometry(2.05, 0.012, 8, 80);
    const ringMat = new MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: themeRef.current ? 0.25 : 0.2,
    });
    const ring = new Mesh(ringGeo, ringMat);
    ring.rotation.set(1.25, 0.3, 0);

    const group = new Group();
    group.add(new Mesh(octGeo, octMat), new Points(ptGeo, ptMat), ring);
    scene.add(group);

    const pointer = { y: 0 };
    const onPointerMove = (e: PointerEvent) => {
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

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!activeRef.current || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const dark = themeRef.current;
      const pHex = dark ? "#38bdf8" : "#0369a1";
      const sHex = dark ? "#34d399" : "#047857";
      ptMat.uniforms.uColor.value.set(sHex);
      ptMat.uniforms.uOpacity.value = dark ? 0.72 : 0.55;
      octMat.color.set(pHex);
      octMat.opacity = dark ? 0.16 : 0.14;
      ringMat.color.set(pHex);
      ringMat.opacity = dark ? 0.25 : 0.2;

      group.rotation.y += dt * 0.2;
      group.rotation.x = MathUtils.lerp(group.rotation.x, pointer.y * 0.25, dt * 3);
      ring.rotation.z -= dt * 0.26;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      ptGeo.dispose();
      ptMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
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
