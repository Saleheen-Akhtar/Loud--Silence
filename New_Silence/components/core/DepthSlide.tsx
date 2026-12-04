"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/motion";

interface DepthSlideProps {
  src?: string;
  depthSrc?: string;
  alt?: string;
  className?: string;
  dispScale?: number;
  intensity?: number;
  /** CSS-style focal anchor [x, y] in 0..1 (0,0 = top-left, 0.5,0.2 = top-weighted portrait) */
  focalPoint?: [number, number];
}

const VERTEX_SHADER = `
  uniform sampler2D tDepth;
  uniform float uDispScale;
  uniform float uDispContrast;
  uniform float uDispGamma;
  uniform float uContainerAspect;
  uniform float uImageAspect;
  uniform vec2 uFocalPoint;
  varying vec2 vCoverUv;

  vec2 computeCoverUv(vec2 uv) {
    float scaleX = 1.0;
    float scaleY = 1.0;
    if (uContainerAspect > uImageAspect) {
      scaleY = uImageAspect / uContainerAspect;
    } else {
      scaleX = uContainerAspect / uImageAspect;
    }
    return vec2(
      uv.x * scaleX + (1.0 - scaleX) * uFocalPoint.x,
      uv.y * scaleY + (1.0 - scaleY) * (1.0 - uFocalPoint.y)
    );
  }

  void main() {
    vCoverUv = computeCoverUv(uv);
    float d = texture2D(tDepth, vCoverUv).r;
    d = pow(clamp((d - 0.5) * uDispContrast + 0.5, 0.0, 1.0), uDispGamma);
    vec3 displaced = position + normal * ((d - 0.5) * uDispScale);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D tMap;
  uniform sampler2D tDepth;
  uniform vec2 uLightDir;
  varying vec2 vCoverUv;

  void main() {
    vec2 uv = clamp(vCoverUv, 0.001, 0.999);
    vec4 tex = texture2D(tMap, uv);
    float stepSize = 1.0 / 768.0;

    float dL = texture2D(tDepth, clamp(uv - vec2(stepSize, 0.0), 0.0, 1.0)).r;
    float dR = texture2D(tDepth, clamp(uv + vec2(stepSize, 0.0), 0.0, 1.0)).r;
    float dD = texture2D(tDepth, clamp(uv - vec2(0.0, stepSize), 0.0, 1.0)).r;
    float dU = texture2D(tDepth, clamp(uv + vec2(0.0, stepSize), 0.0, 1.0)).r;

    vec3 norm = normalize(vec3((dL - dR) * 3.0, (dD - dU) * 3.0, 0.45));
    vec3 lightVec = normalize(vec3(uLightDir.x, uLightDir.y, 1.0));
    float diff = max(dot(norm, lightVec), 0.0);

    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float headroom = (1.0 - luma) * 0.28;
    vec3 lit = tex.rgb + tex.rgb * diff * headroom;

    gl_FragColor = vec4(lit, tex.a);
  }
`;

function createProceduralColorTexture(): THREE.DataTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const nx = x / size;
      const ny = y / size;
      const dx = nx - 0.5;
      const dy = ny - 0.45;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const glow = Math.max(0, 1 - dist * 2.1);
      data[i] = Math.min(255, Math.floor(18 + glow * 215));
      data[i + 1] = Math.min(255, Math.floor(14 + glow * 165));
      data[i + 2] = Math.min(255, Math.floor(24 + glow * 48));
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

function createProceduralDepthTexture(): THREE.DataTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const nx = x / size;
      const ny = y / size;
      const dx = nx - 0.5;
      const dy = ny - 0.5;
      const radial = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 1.7);
      const wave = 0.15 * Math.sin(nx * Math.PI * 4) * Math.cos(ny * Math.PI * 3);
      const val = Math.floor(Math.max(0, Math.min(1, radial * 0.85 + wave + 0.1)) * 255);
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

export function DepthSlide({
  src,
  depthSrc,
  alt = "Loud Silence 3D visual",
  className = "w-full h-full",
  dispScale = 0.14,
  intensity = 0.14,
  focalPoint = [0.5, 0.0],
}: DepthSlideProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  const focalX = focalPoint[0];
  const focalY = focalPoint[1];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    if (reduced) {
      setWebglReady(false);
      return;
    }

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const aspect = width / height;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(19, aspect, 0.1, 100);
    camera.position.z = 2.65;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const fallbackColor = createProceduralColorTexture();
    const fallbackDepth = createProceduralDepthTexture();

    const uniforms = {
      tMap: { value: fallbackColor as THREE.Texture },
      tDepth: { value: fallbackDepth as THREE.Texture },
      uDispScale: { value: dispScale },
      uDispContrast: { value: 1.0 },
      uDispGamma: { value: 1.0 },
      uLightDir: { value: new THREE.Vector2(0.15, 0.25) },
      uContainerAspect: { value: aspect },
      uImageAspect: { value: 1.0 },
      uFocalPoint: { value: new THREE.Vector2(focalX, focalY) },
    };

    if (src) {
      loader.load(
        src,
        (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          const img = tex.image as { width?: number; height?: number } | undefined;
          if (img?.width && img?.height) {
            uniforms.uImageAspect.value = img.width / img.height;
          }
          uniforms.tMap.value = tex;
          setWebglReady(true);
        },
        undefined,
        () => {
          setWebglReady(true);
        }
      );
    } else {
      setWebglReady(true);
    }

    if (depthSrc) {
      loader.load(
        depthSrc,
        (tex) => {
          tex.minFilter = THREE.LinearFilter;
          uniforms.tDepth.value = tex;
        },
        undefined,
        () => {
          // Keep procedural depth fallback
        }
      );
    }

    let geometry = new THREE.PlaneGeometry(aspect, 1, 32, 32);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(1.04, 1.04, 1); // Subtle overscan so tilt never exposes edges without clipping faces
    scene.add(mesh);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let inView = true;
    let rafId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const renderLoop = (now: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }
      const t = (now - startTime) * 0.001;
      curX += (targetX - curX) * 0.03;
      curY += (targetY - curY) * 0.03;

      const idleY = Math.sin(t * 0.5) * 0.016;
      const idleX = Math.sin(t * 0.35 + 1.3) * 0.011;

      mesh.rotation.y = idleY + curX * intensity;
      mesh.rotation.x = idleX - curY * (intensity * 0.53);
      uniforms.uLightDir.value.set(curX * 0.65 + 0.15, curY * 0.65 + 0.25);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        inView = visible;
        if (visible && rafId === 0) {
          rafId = requestAnimationFrame(renderLoop);
        } else if (!visible && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      uniforms.uContainerAspect.value = nextAspect;

      const nextGeo = new THREE.PlaneGeometry(nextAspect, 1, 32, 32);
      mesh.geometry = nextGeo;
      geometry.dispose();
      geometry = nextGeo;

      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      fallbackColor.dispose();
      fallbackDepth.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [src, depthSrc, dispScale, intensity, focalX, focalY]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${className}`}
    >
      {/* SSR / Reduced-Motion / Pre-WebGL Fallback with matching object-cover + focalPoint */}
      {src && (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            webglReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{ objectPosition: `${focalX * 100}% ${focalY * 100}%` }}
        />
      )}
    </div>
  );
}
