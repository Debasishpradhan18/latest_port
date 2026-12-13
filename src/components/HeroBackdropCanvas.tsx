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

  const blobGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.38, 96, 96);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i);
      const wave =
        1 +
        0.085 * Math.sin(v.x * 2.1 + 0.4) * Math.cos(v.y * 2.0) +
        0.05 * Math.sin(v.z * 2.8 + v.x * 1.2);
      v.multiplyScalar(wave);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = pointer.x * 0.24 + scrollProgress * 1.25;
      const targetRotX = -pointer.y * 0.15;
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
      blobRef.current.rotation.z = t * 0.11;
      blobRef.current.rotation.y = t * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = 1.12 + Math.sin(t * 0.42) * 0.1;
      ringRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.3} rotationIntensity={0.14} floatIntensity={0.28}>
        <mesh ref={blobRef} geometry={blobGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#FFC78B"
            emissive="#F58A1F"
            emissiveIntensity={0.12}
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

      <mesh ref={ringRef} position={[0, 0, -0.15]}>
        <torusGeometry args={[1.92, 0.04, 36, 144]} />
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

      <ContactShadows
        frames={1}
        resolution={256}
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

      <Environment resolution={128} frames={1}>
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
