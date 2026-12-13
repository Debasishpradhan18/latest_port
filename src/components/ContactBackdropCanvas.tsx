"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface ContactBackdropCanvasProps {
  active: boolean;
}

function FloatingContactAccents() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.22;
      sphereRef.current.position.y = 0.88 + Math.sin(t * 0.8) * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = 1.05 + Math.sin(t * 0.5) * 0.16;
      ringRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.24}>
        {/* High-res translucent amber sphere */}
        <mesh ref={sphereRef} position={[1.4, 0.88, -0.4]}>
          <sphereGeometry args={[0.74, 64, 64]} />
          <meshPhysicalMaterial
            color="#FFC78B"
            emissive="#F58A1F"
            emissiveIntensity={0.18}
            roughness={0.12}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.06}
            ior={1.52}
            reflectivity={0.94}
            envMapIntensity={1.7}
            transparent
            opacity={0.82}
          />
        </mesh>

        {/* Smooth frosted glass ring */}
        <mesh ref={ringRef} position={[-1.3, -0.9, -0.6]}>
          <torusGeometry args={[0.94, 0.066, 36, 128]} />
          <meshPhysicalMaterial
            color="#FFFCF8"
            roughness={0.14}
            metalness={0.12}
            clearcoat={0.92}
            envMapIntensity={1.5}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function ContactBackdropCanvas({
  active,
}: ContactBackdropCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.95} color="#FFF4E6" />
      <directionalLight position={[4, 5, 4]} intensity={1.7} color="#FFFCF8" />
      <pointLight position={[-3, -2, 3]} intensity={1.4} color="#F58A1F" />

      <Environment resolution={64} frames={1}>
        <Lightformer
          form="circle"
          intensity={2.4}
          position={[3, 4, 3]}
          scale={4}
          color="#FFFCF8"
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          position={[-4, -2, 2]}
          scale={[5, 3, 1]}
          color="#FFD5A2"
        />
      </Environment>

      <FloatingContactAccents />
    </Canvas>
  );
}
