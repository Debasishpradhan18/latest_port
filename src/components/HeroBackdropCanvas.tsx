"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface HeroBackdropCanvasProps {
  pointer: { x: number; y: number };
  scrollProgress: number;
  active: boolean;
}

function OrganicAmberSculpture({
  pointer,
  scrollProgress,
}: {
  pointer: { x: number; y: number };
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const blobRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const gemRef = useRef<THREE.Mesh>(null);

  const blobGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.42, 4);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i);
      const wave =
        1 +
        0.11 * Math.sin(v.x * 2.4 + 0.5) * Math.cos(v.y * 2.1) +
        0.07 * Math.sin(v.z * 3.1);
      v.multiplyScalar(wave);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = pointer.x * 0.28 + scrollProgress * 1.4;
      const targetRotX = -pointer.y * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5),
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5),
      );
    }

    if (blobRef.current) {
      blobRef.current.rotation.z = t * 0.14;
      blobRef.current.rotation.y = t * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = 1.08 + Math.sin(t * 0.45) * 0.12;
      ringRef.current.rotation.z = t * 0.22;
    }
    if (orbRef.current) {
      orbRef.current.position.y = 1.45 + Math.sin(t * 1.1) * 0.14;
    }
    if (gemRef.current) {
      gemRef.current.rotation.y = t * 0.5;
      gemRef.current.rotation.x = t * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.35}>
        <mesh ref={blobRef} geometry={blobGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#FFC78B"
            emissive="#F58A1F"
            emissiveIntensity={0.14}
            roughness={0.18}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.1}
            ior={1.5}
            reflectivity={0.9}
            envMapIntensity={1.5}
            transparent
            opacity={0.88}
          />
        </mesh>
      </Float>

      {/* Subtle warm frosted ring */}
      <mesh ref={ringRef} position={[0, 0, -0.15]}>
        <torusGeometry args={[1.95, 0.045, 20, 96]} />
        <meshPhysicalMaterial
          color="#FFFCF8"
          roughness={0.18}
          metalness={0.12}
          clearcoat={0.85}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Small decorative geometric accents */}
      <mesh ref={orbRef} position={[1.55, 1.45, 0.55]}>
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshStandardMaterial
          color="#F58A1F"
          roughness={0.22}
          metalness={0.1}
        />
      </mesh>

      <mesh ref={gemRef} position={[-1.65, -1.25, 0.45]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color="#41230F"
          roughness={0.28}
          metalness={0.35}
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
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.95} color="#FFF4E5" />
      <directionalLight position={[4, 5, 5]} intensity={1.7} color="#FFFCF8" />
      <pointLight position={[-4, -2, 3]} intensity={1.4} color="#F58A1F" />

      <Environment resolution={128}>
        <Lightformer
          form="circle"
          intensity={2.4}
          position={[4, 4, 4]}
          scale={5}
          color="#FFFCF8"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[-5, 1, 2]}
          scale={[6, 4, 1]}
          color="#FFD5A2"
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          position={[0, -4, 2]}
          scale={5}
          color="#F58A1F"
        />
      </Environment>

      <OrganicAmberSculpture pointer={pointer} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
