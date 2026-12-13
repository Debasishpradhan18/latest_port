"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
} from "@react-three/drei";
import * as THREE from "three";

interface SkillsSculptureCanvasProps {
  active: boolean;
  pointer: { x: number; y: number };
}

function AmberOrbitalSculpture({
  pointer,
}: {
  pointer: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.34,
        Math.min(1, delta * 3.8),
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.24,
        Math.min(1, delta * 3.8),
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.38;
      coreRef.current.rotation.x = Math.sin(t * 0.45) * 0.18;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.22;
      ringOneRef.current.rotation.x = Math.PI / 2.5 + Math.sin(t * 0.5) * 0.08;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -t * 0.16;
      ringTwoRef.current.rotation.y = t * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.34}>
        {/* Smooth high-resolution translucent amber glass sphere */}
        <mesh castShadow>
          <sphereGeometry args={[1.05, 72, 72]} />
          <meshPhysicalMaterial
            color="#FFD5A2"
            emissive="#F58A1F"
            emissiveIntensity={0.12}
            roughness={0.08}
            metalness={0.04}
            ior={1.54}
            reflectivity={0.96}
            envMapIntensity={1.9}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Smooth glowing amber core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.48, 2]} />
          <meshPhysicalMaterial
            color="#F58A1F"
            emissive="#F58A1F"
            emissiveIntensity={0.32}
            roughness={0.18}
            metalness={0.25}
            clearcoat={0.85}
          />
        </mesh>

        {/* Primary pearl orbital ring */}
        <mesh ref={ringOneRef}>
          <torusGeometry args={[1.56, 0.032, 36, 144]} />
          <meshPhysicalMaterial
            color="#FFFCF8"
            roughness={0.14}
            metalness={0.2}
            clearcoat={0.9}
          />
        </mesh>

        {/* Secondary warm amber orbital ring */}
        <mesh ref={ringTwoRef} rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.34, 0.022, 32, 128]} />
          <meshPhysicalMaterial
            color="#F58A1F"
            roughness={0.18}
            metalness={0.25}
            clearcoat={0.9}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      <ContactShadows
        frames={1}
        resolution={256}
        position={[0, -1.85, 0]}
        opacity={0.26}
        scale={6.8}
        blur={2.5}
        far={4}
        color="#41230F"
      />
    </group>
  );
}

export default function SkillsSculptureCanvas({
  active,
  pointer,
}: SkillsSculptureCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0.2, 4.8], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.85} color="#FFF3E0" />
      <directionalLight position={[4, 6, 4]} intensity={1.85} color="#FFFCF8" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#F58A1F" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="circle"
          intensity={2.8}
          position={[3, 5, 4]}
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
          position={[0, -4, 3]}
          scale={4}
          color="#F58A1F"
        />
      </Environment>

      <AmberOrbitalSculpture pointer={pointer} />
    </Canvas>
  );
}
