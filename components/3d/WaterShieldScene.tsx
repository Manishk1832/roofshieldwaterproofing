"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// 3D Architectural Building Model
function BuildingModel() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      {/* Foundation & Ground Slab */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[3.2, 0.1, 3.2]} />
        <meshStandardMaterial color="#0B192C" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Main Center Tower */}
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[1.2, 2.2, 1.2]} />
        <meshStandardMaterial color="#1E3A5F" roughness={0.3} metalness={0.6} />
      </mesh>

      {/* Center Tower Glass Facade Elements */}
      <mesh position={[0, 1.1, 0.62]}>
        <planeGeometry args={[1.0, 1.8]} />
        <meshStandardMaterial
          color="#38BDF8"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Left Residential / Commercial Wing */}
      <mesh position={[-1.0, 0.65, 0.2]}>
        <boxGeometry args={[0.9, 1.3, 1.4]} />
        <meshStandardMaterial color="#132744" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Right Modern Annex Wing */}
      <mesh position={[1.0, 0.5, -0.1]}>
        <boxGeometry args={[0.8, 1.0, 1.2]} />
        <meshStandardMaterial color="#182E4D" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Roof Parapets & Terraces */}
      <mesh position={[0, 2.23, 0]}>
        <boxGeometry args={[1.25, 0.06, 1.25]} />
        <meshStandardMaterial color="#0284C7" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Architectural Antenna Mast */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.02, 0.04, 0.6, 8]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.9} />
      </mesh>
    </group>
  );
}

// Translucent Glowing Protective Water Shield
function WaterShieldForcefield() {
  const shieldRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (shieldRef.current) {
      // Gentle breathing wave effect
      const scale = 1 + Math.sin(elapsed * 1.5) * 0.02;
      shieldRef.current.scale.set(scale, scale, scale);
      shieldRef.current.rotation.y = elapsed * 0.15;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -elapsed * 0.25;
    }
  });

  return (
    <group position={[0, 0.5, 0]}>
      {/* Translucent Dome Water Shield (Optimized Standard Material) */}
      <mesh ref={shieldRef}>
        <sphereGeometry args={[2.0, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial
          color="#38BDF8"
          transparent
          opacity={0.4}
          roughness={0.15}
          metalness={0.7}
          emissive="#0284C7"
          emissiveIntensity={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Glowing Water Energy Boundary Ring */}
      <mesh ref={ringRef} position={[0, -1.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 2.05, 28]} />
        <meshBasicMaterial
          color="#00E5FF"
          side={THREE.DoubleSide}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

// Deflected Rain / Water Droplets (Optimized to 60 particles)
function DeflectedDroplets() {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions] = useState(() => {
    const coords = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      const radius = 2.05 + Math.random() * 0.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * (Math.PI * 0.45);

      coords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      coords[i * 3 + 1] = 0.5 + radius * Math.cos(phi);
      coords[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return coords;
  });

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#7DD3FC"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Scene Root with gentle pointer interaction
function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (groupRef.current) {
      // Subtle smooth parallax following cursor
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.2 + 0.15,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FFFFFF" />
      <pointLight position={[-4, -2, -3]} intensity={0.6} color="#0284C7" />
      <pointLight position={[0, 2, 0]} intensity={1.2} color="#38BDF8" />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <BuildingModel />
        <WaterShieldForcefield />
        <DeflectedDroplets />
      </Float>
    </group>
  );
}

export default function WaterShieldScene() {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Check WebGL availability
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (!gl) {
          setHasWebGL(false);
        }
      } catch {
        setHasWebGL(false);
      }

      // Check reduced motion
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches) {
        setReducedMotion(true);
      }
    }, 0);

    // Pause 3D canvas when off-screen to save 100% GPU
    const currentContainer = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "150px" }
    );

    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      clearTimeout(timer);
      if (currentContainer) observer.unobserve(currentContainer);
    };
  }, []);

  if (!hasWebGL || reducedMotion) {
    return (
      <div className="relative w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden glass-panel border border-slate-800 flex items-center justify-center">
        <Image
          src="/images/water-shield-fallback.svg"
          alt="RoofShield 3D Water Shield Architectural Model Fallback"
          fill
          className="object-contain p-6"
        />
        <div className="absolute bottom-4 left-4 text-xs font-semibold text-slate-400 bg-navy-950/80 px-3 py-1 rounded-md border border-slate-800">
          Architectural Shield Schematic (2D Fallback)
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden glass-panel border border-slate-800 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950"
    >
      {isVisible ? (
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
              Initializing 3D Shield Environment...
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 1.2, 4.5], fov: 45 }}
            gl={{ antialias: false, powerPreference: "high-performance" }}
            dpr={1}
          >
            <SceneContent />
          </Canvas>
        </Suspense>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
          Shield Model Standby
        </div>
      )}

      {/* Floating 3D Badge */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-navy-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-electric-400/30 text-[11px] text-slate-300 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-electric-400 animate-pulse" />
        <span>Interactive 3D Architectural Shield • Move cursor</span>
      </div>
    </div>
  );
}
