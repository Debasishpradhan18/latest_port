"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface ContrastSculptureCanvasProps {
  active: boolean;
  pointer: { x: number; y: number };
  scrollProgress?: number;
}

function TwistedGlassTorus({
  pointer,
  scrollProgress,
}: {
  pointer: { x: number; y: number };
  scrollProgress: number;
}) {
  const knotRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.24;
      knotRef.current.rotation.x = THREE.MathUtils.lerp(
        knotRef.current.rotation.x,
        -pointer.y * 0.3 + scrollProgress * 0.8 + Math.sin(t * 0.38) * 0.14,
        Math.min(1, delta * 3.5),
      );
      knotRef.current.rotation.z = THREE.MathUtils.lerp(
        knotRef.current.rotation.z,
        pointer.x * 0.25,
        Math.min(1, delta * 3.5),
      );
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.14;
      haloRef.current.rotation.x = 1.2 + Math.cos(t * 0.4) * 0.12;
    }
  });

  return (
    <group>
      <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.3}>
        {/* High-resolution twisted amber glass torus knot */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.96, 0.3, 220, 48, 2, 3]} />
          <meshPhysicalMaterial
            color="#FFC88A"
            emissive="#F58A1F"
            emissiveIntensity={0.22}
            roughness={0.08}
            metalness={0.08}
            ior={1.55}
            reflectivity={0.98}
            envMapIntensity={2.0}
            clearcoat={1}
            clearcoatRoughness={0.04}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Interlocking brushed champagne-gold ring */}
        <mesh ref={haloRef}>
          <torusGeometry args={[1.66, 0.026, 32, 144]} />
          <meshPhysicalMaterial
            color="#FFD5A2"
            roughness={0.18}
            metalness={0.45}
            clearcoat={0.9}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function ContrastSculptureCanvas({
  active,
  pointer,
  scrollProgress = 0,
}: ContrastSculptureCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0, 4.9], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} color="#FFE8CC" />
      <directionalLight position={[4, 5, 4]} intensity={2.0} color="#FFFCF8" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#F58A1F" />

      <Environment resolution={256}>
        <Lightformer
          form="circle"
          intensity={3.0}
          position={[4, 4, 4]}
          scale={5}
          color="#FFFCF8"
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[-5, 1, 2]}
          scale={[6, 4, 1]}
          color="#F58A1F"
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          position={[0, -4, 3]}
          scale={4}
          color="#FFD5A2"
        />
      </Environment>

      <TwistedGlassTorus pointer={pointer} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
