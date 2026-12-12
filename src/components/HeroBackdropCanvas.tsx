"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
} from "@react-three/drei";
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
    const geo = new THREE.SphereGeometry(1.36, 96, 96);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i);
      const wave =
        1 +
        0.09 * Math.sin(v.x * 2.1 + 0.4) * Math.cos(v.y * 2.0) +
        0.055 * Math.sin(v.z * 2.8 + v.x * 1.2);
      v.multiplyScalar(wave);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = pointer.x * 0.26 + scrollProgress * 1.35;
      const targetRotX = -pointer.y * 0.16;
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
      blobRef.current.rotation.z = t * 0.12;
      blobRef.current.rotation.y = t * 0.16;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = 1.1 + Math.sin(t * 0.45) * 0.12;
      ringRef.current.rotation.z = t * 0.2;
    }
    if (orbRef.current) {
      orbRef.current.position.y = 1.48 + Math.sin(t * 1.05) * 0.14;
    }
    if (gemRef.current) {
      gemRef.current.rotation.y = t * 0.42;
      gemRef.current.rotation.x = t * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.32}>
        <mesh ref={blobRef} geometry={blobGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#FFC78B"
            emissive="#F58A1F"
            emissiveIntensity={0.14}
            roughness={0.12}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.07}
            ior={1.52}
            reflectivity={0.96}
            envMapIntensity={1.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>

      {/* High-resolution frosted halo ring */}
      <mesh ref={ringRef} position={[0, 0, -0.15]}>
        <torusGeometry args={[1.92, 0.044, 36, 144]} />
        <meshPhysicalMaterial
          color="#FFFCF8"
          roughness={0.14}
          metalness={0.14}
          clearcoat={0.9}
          envMapIntensity={1.5}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Smooth amber accent sphere */}
      <mesh ref={orbRef} position={[1.55, 1.48, 0.55]}>
        <sphereGeometry args={[0.17, 48, 48]} />
        <meshPhysicalMaterial
          color="#F58A1F"
          roughness={0.16}
          metalness={0.08}
          clearcoat={0.9}
        />
      </mesh>

      {/* Espresso accent capsule */}
      <mesh ref={gemRef} position={[-1.62, -1.22, 0.45]}>
        <capsuleGeometry args={[0.13, 0.18, 16, 32]} />
        <meshPhysicalMaterial
          color="#41230F"
          roughness={0.22}
          metalness={0.28}
          clearcoat={0.75}
        />
      </mesh>

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.22}
        scale={6.5}
        blur={2.6}
        far={4}
        color="#41230F"
      />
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
      <ambientLight intensity={0.9} color="#FFF4E5" />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#FFFCF8" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#F58A1F" />

      <Environment resolution={256}>
        <Lightformer
          form="circle"
          intensity={2.6}
          position={[4, 4, 4]}
          scale={5}
          color="#FFFCF8"
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          position={[-5, 1, 2]}
          scale={[6, 4, 1]}
          color="#FFD5A2"
        />
        <Lightformer
          form="ring"
          intensity={1.3}
          position={[0, -4, 2]}
          scale={5}
          color="#F58A1F"
        />
      </Environment>

      <OrganicAmberSculpture pointer={pointer} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
