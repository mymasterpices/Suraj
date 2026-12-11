'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function WebGLFallback() {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#4F6BFF]/25 flex items-center justify-center animate-spin-slow">
        <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-[#7C3AED]/30 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#4F6BFF]/30 via-[#7C3AED]/25 to-[#22D3EE]/20 blur-xl" />
        </div>
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#22D3EE] shadow-lg shadow-[#22D3EE]/60" />
      </div>
    </div>
  );
}

export default function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 6.4 : 5.6);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Custom GLSL Fresnel + subtle vertex displacement core
    const vertexShader = `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying float vNoise;

      float wave(vec3 p) {
        return sin(p.x * 2.4 + uTime * 1.1) * cos(p.y * 2.4 - uTime * 0.9) * sin(p.z * 2.4 + uTime * 0.7);
      }

      void main() {
        vNormal = normalize(normalMatrix * normal);
        float displacement = wave(position) * 0.11;
        vNoise = displacement;
        vec3 newPos = position + normal * displacement;
        vec4 mvPosition = modelViewMatrix * vec4(newPos, 1.0);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying float vNoise;

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

        vec3 deepCore = vec3(0.05, 0.07, 0.14);
        vec3 electricBlue = vec3(0.31, 0.42, 1.0);
        vec3 violet = vec3(0.49, 0.23, 0.93);
        vec3 cyan = vec3(0.13, 0.83, 0.93);

        float mixFactor = 0.5 + 0.5 * sin(uTime * 0.7 + vNoise * 6.0);
        vec3 rimColor = mix(electricBlue, violet, mixFactor);
        rimColor = mix(rimColor, cyan, fresnel * 0.35);

        vec3 color = mix(deepCore, rimColor, clamp(fresnel * 1.25 + 0.15, 0.0, 1.0));
        float alpha = clamp(0.28 + fresnel * 0.72, 0.0, 0.95);
        gl_FragColor = vec4(color, alpha);
      }
    `;

    const coreGeo = new THREE.IcosahedronGeometry(1.12, isMobile ? 3 : 5);
    const coreUniforms = {
      uTime: { value: 0 },
    };
    const coreMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: coreUniforms,
      transparent: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Sculpted outer geodesic wireframe lattice
    const cageGeo = new THREE.IcosahedronGeometry(1.66, 1);
    const cageWire = new THREE.WireframeGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x637dff,
      transparent: true,
      opacity: 0.45,
    });
    const cageLines = new THREE.LineSegments(cageWire, cageMat);
    rootGroup.add(cageLines);

    // 3. Precision tilted orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.008, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.36,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.45, 0.006, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.42, 0.2);
    rootGroup.add(ring2);

    // 4. Orbital particle constellation
    const particleCount = isMobile ? 90 : 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: isMobile ? 0.025 : 0.028,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    // Pointer tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetMouse.x = nx;
      targetMouse.y = ny;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize observer
    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // Pause rendering when offscreen or hidden for optimal battery & FPS
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !isTabVisible || !renderer) return;

      const elapsed = clock.getElapsedTime();
      coreUniforms.uTime.value = elapsed;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

      coreMesh.rotation.y = elapsed * 0.16 + currentMouse.x * 0.35;
      coreMesh.rotation.x = elapsed * 0.09 + currentMouse.y * 0.25;

      cageLines.rotation.y = -elapsed * 0.11 + currentMouse.x * 0.45;
      cageLines.rotation.z = elapsed * 0.07;

      ring1.rotation.z = elapsed * 0.18;
      ring2.rotation.z = -elapsed * 0.14;

      particles.rotation.y = elapsed * 0.05 + currentMouse.x * 0.12;
      particles.rotation.x = currentMouse.y * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageWire.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (fallback) {
    return <WebGLFallback />;
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full relative"
      aria-label="Interactive 3D geometric architecture visualization"
    />
  );
}
