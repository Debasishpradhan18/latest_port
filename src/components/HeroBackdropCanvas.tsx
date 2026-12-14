"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface HeroBackdropCanvasProps {
  pointer: { x: number; y: number };
  scrollProgress: number;
  active: boolean;
}

function ChampagneOrbitalSculpture({
  pointer,
  scrollProgress,
}: {
  pointer: { x: number; y: number };
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const orbGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.18, 72, 72);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i);
      const wave =
        1 +
        0.055 * Math.sin(v.x * 2.0 + 0.4) * Math.cos(v.y * 1.9) +
        0.035 * Math.sin(v.z * 2.4 + v.x * 1.1);
      v.multiplyScalar(wave);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = pointer.x * 0.16 + scrollProgress * 0.9;
      const targetRotX = -pointer.y * 0.11;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.2),
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.2),
      );
    }

    if (orbRef.current) {
      orbRef.current.rotation.y = t * 0.12;
      orbRef.current.rotation.z = t * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = 1.18 + Math.sin(t * 0.35) * 0.06;
      outerRingRef.current.rotation.y = 0.24 + Math.cos(t * 0.28) * 0.05;
      outerRingRef.current.rotation.z = t * 0.15;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = -1.14 + Math.cos(t * 0.32) * 0.05;
      innerRingRef.current.rotation.y = -0.32;
      innerRingRef.current.rotation.z = -t * 0.11;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Subtle translucent champagne-peach backing volume */}
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.2}>
        <mesh ref={orbRef} geometry={orbGeo} position={[0, 0, -0.55]}>
          <meshPhysicalMaterial
            color="#FFD5A2"
            emissive="#F58A1F"
            emissiveIntensity={0.08}
            roughness={0.22}
            metalness={0.05}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
            ior={1.45}
            reflectivity={0.9}
            envMapIntensity={1.4}
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>

      {/* Primary brushed champagne-gold orbital ring behind portrait */}
      <mesh ref={outerRingRef} position={[0, 0, -0.25]}>
        <torusGeometry args={[2.14, 0.024, 36, 180]} />
        <meshPhysicalMaterial
          color="#D8B58B"
          roughness={0.26}
          metalness={0.84}
          clearcoat={0.72}
          clearcoatRoughness={0.22}
          reflectivity={0.96}
          envMapIntensity={1.75}
        />
      </mesh>

      {/* Delicate secondary champagne filament ring */}
      <mesh ref={innerRingRef} position={[0, 0, -0.32]}>
        <torusGeometry args={[1.88, 0.014, 28, 160]} />
        <meshPhysicalMaterial
          color="#EAD3B4"
          roughness={0.3}
          metalness={0.76}
          clearcoat={0.55}
          clearcoatRoughness={0.25}
          envMapIntensity={1.5}
          transparent
          opacity={0.72}
        />
      </mesh>
    </group>
  );
}

export default function HeroBackdropCanvas({
  pointer,
  scrollProgress,
  active,
}: HeroBackdropCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0, 5.6], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.95} color="#FAF6EF" />
      <directionalLight position={[4, 5, 5]} intensity={1.9} color="#FFFCF8" />
      <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#D8B58B" />
      <pointLight position={[2, -3, 3]} intensity={1.2} color="#F58A1F" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="circle"
          intensity={2.8}
          position={[4, 4, 4]}
          scale={5}
          color="#FFFCF8"
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          position={[-5, 2, 2]}
          scale={[6, 4, 1]}
          color="#FFD5A2"
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          position={[0, -4, 2]}
          scale={5}
          color="#D8B58B"
        />
      </Environment>

      <ChampagneOrbitalSculpture
        pointer={pointer}
        scrollProgress={scrollProgress}
      />
    </Canvas>
  );
}
