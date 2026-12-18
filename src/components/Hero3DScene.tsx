'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// 5 Domain Accent Colors from skill.md
const DOMAIN_COLORS = [
  0x38bdf8, // Pathfinding: Sky Blue
  0x10b981, // Data Mining: Emerald Green
  0xf59e0b, // Machine Learning: Amber Gold
  0x8b5cf6, // NLP: Violet Purple
  0x06b6d4, // Forecasting: Cyan Blue
];

interface Hero3DSceneProps {
  modelMode?: 'torus' | 'network' | 'lattice';
}

export function Hero3DScene({ modelMode = 'torus' }: Hero3DSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const activeModeRef = useRef(modelMode);
  activeModeRef.current = modelMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, High-Precision WebGL Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 700;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 2. High-Impact Studio Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    // Primary Crisp Directional Light
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    // Fill Light
    const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.5);
    fillLight.position.set(-5, -3, 3);
    scene.add(fillLight);

    // Domain Rim Light 1: Sky Blue (#38BDF8)
    const rimSky = new THREE.PointLight(0x38bdf8, 4.0, 20);
    rimSky.position.set(-5, -4, 3.5);
    scene.add(rimSky);

    // Domain Rim Light 2: Violet (#8B5CF6)
    const rimViolet = new THREE.PointLight(0x8b5cf6, 3.5, 18);
    rimViolet.position.set(4, 5, -2);
    scene.add(rimViolet);

    // Domain Rim Light 3: Emerald (#10B981)
    const rimEmerald = new THREE.PointLight(0x10b981, 2.4, 16);
    rimEmerald.position.set(0, -5, -3);
    scene.add(rimEmerald);

    // 3. Central Algorithmic Sculptural Core
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Visible, High-Spec Gunmetal Titanium Physical Material
    const sculptureMat = new THREE.MeshPhysicalMaterial({
      color: 0x333d4b, // Rich gunmetal slate
      emissive: 0x0c1118,
      metalness: 0.88,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
      wireframe: false,
    });

    // Mesh 1: Torus Knot (Topologi Algoritma)
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.36, 180, 36, 2, 3);
    const knotMesh = new THREE.Mesh(knotGeo, sculptureMat);
    rootGroup.add(knotMesh);

    // Mesh 2: Inner Geodesic Wireframe Lattice (Cyan tint)
    const wireGeo = new THREE.IcosahedronGeometry(0.85, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Equatorial Orbital Coordinate Ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.015, 16, 140);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.5,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.5;
    ringMesh.rotation.y = Math.PI / 8;
    rootGroup.add(ringMesh);

    // Polar Orbital Ring (Violet tint)
    const ringGeo2 = new THREE.TorusGeometry(2.15, 0.012, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.4,
    });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.x = -Math.PI / 3;
    ringMesh2.rotation.z = Math.PI / 5;
    rootGroup.add(ringMesh2);

    // 4. Vibrant Algorithmic Data Nodes with 5 Domain Colors
    const nodeCount = 20;
    const nodeGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const nodesGroup = new THREE.Group();
    rootGroup.add(nodesGroup);

    const nodeMeshes: THREE.Mesh[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const color = DOMAIN_COLORS[i % DOMAIN_COLORS.length];
      const nodeMat = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.95,
      });

      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.35;
      node.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.35,
        Math.sin(angle) * radius
      );

      nodesGroup.add(node);
      nodeMeshes.push(node);
    }

    // 5. Subtle Floating Starfield Particles (Depth Ambience)
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 14;
      particlePositions[i + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8 - 2;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x64748b,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 6. Smooth Mouse Interaction & Drag Physics
    let isDragging = false;
    let previousMouse = { x: 0, y: 0 };
    let dragVelocity = { x: 0, y: 0 };

    let targetParallax = { x: 0, y: 0 };
    let currentParallax = { x: 0, y: 0 };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      setIsInteracting(true);
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMouse = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      targetParallax.x = (clientX / window.innerWidth - 0.5) * 0.6;
      targetParallax.y = (clientY / window.innerHeight - 0.5) * 0.6;

      if (isDragging) {
        const deltaX = clientX - previousMouse.x;
        const deltaY = clientY - previousMouse.y;

        dragVelocity.x += deltaX * 0.006;
        dragVelocity.y += deltaY * 0.006;

        previousMouse = { x: clientX, y: clientY };
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    dom.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 7. Window Resize Handler
    const onResize = () => {
      if (!container) return;
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || 700;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', onResize);

    // 8. Smooth Physics Render Loop
    let animId: number;
    let time = 0;

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      time += 0.007;

      // Parallax smoothing
      currentParallax.x += (targetParallax.x - currentParallax.x) * 0.05;
      currentParallax.y += (targetParallax.y - currentParallax.y) * 0.05;

      // Drag inertia damping
      dragVelocity.x *= 0.94;
      dragVelocity.y *= 0.94;

      // Base auto rotation + user momentum
      rootGroup.rotation.y += dragVelocity.x + 0.0035;
      rootGroup.rotation.x += dragVelocity.y;

      // Natural subtle harmonic oscillation
      rootGroup.rotation.z = Math.sin(time * 0.4) * 0.06 + currentParallax.x * 0.35;
      rootGroup.position.y = Math.sin(time * 0.8) * 0.1 - currentParallax.y * 0.2;

      // Counter-rotating rings & data nodes
      ringMesh.rotation.z = -time * 0.25;
      ringMesh2.rotation.y = time * 0.2;
      nodesGroup.rotation.y = -time * 0.32;
      wireMesh.rotation.y = time * 0.16;
      wireMesh.rotation.x = -time * 0.12;
      particleSystem.rotation.y = time * 0.02;

      // Node pulsing scale animation
      const pulse = 1 + Math.sin(time * 3) * 0.18;
      for (let i = 0; i < nodeMeshes.length; i++) {
        nodeMeshes[i].scale.set(pulse, pulse, pulse);
      }

      // Dynamic light response
      rimSky.intensity = 3.5 + Math.sin(time * 1.5) * 0.8;
      rimViolet.intensity = 3.0 + Math.cos(time * 1.5) * 0.7;

      renderer.render(scene, camera);
    };

    renderLoop();

    // 9. Resource Cleanup on Unmount
    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      dom.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      window.removeEventListener('resize', onResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      knotGeo.dispose();
      sculptureMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      for (const mesh of nodeMeshes) {
        if (mesh.material instanceof THREE.Material) {
          mesh.material.dispose();
        }
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden flex items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-full pointer-events-auto cursor-grab active:cursor-grabbing"
        style={{
          maskImage: 'radial-gradient(circle at 50% 45%, black 50%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 45%, black 50%, transparent 80%)',
        }}
      />

      {/* Interactive cue badge */}
      <div
        className={`absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isInteracting ? 'opacity-0' : 'opacity-80'
        }`}
      >
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#E2E8F0] bg-[#181818]/90 border border-[#272727] px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-xl shadow-black/60">
          <span className="flex h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
          <span>Tarik kursor untuk memutar model 3D algoritma</span>
        </div>
      </div>
    </div>
  );
}
