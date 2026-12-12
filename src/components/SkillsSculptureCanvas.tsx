"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface SkillsSculptureCanvasProps {
  active: boolean;
  pointer: { x: number; y: number };
}

function AmberGlassSculpture({
  pointer,
}: {
  pointer: { x: number; y: number };
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.28;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        -pointer.y * 0.32 + Math.sin(t * 0.5) * 0.14,
        Math.min(1, delta * 4),
      );
      outerRef.current.rotation.z = THREE.MathUtils.lerp(
        outerRef.current.rotation.z,
        pointer.x * 0.25,
        Math.min(1, delta * 4),
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.45;
      innerRef.current.rotation.z = t * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.6) * 0.1;
    }
  });

  return (
    <group>
      <Float speed={1.7} rotationIntensity={0.25} floatIntensity={0.4}>
        {/* Outer translucent amber faceted glass sculpture */}
        <mesh ref={outerRef} castShadow>
          <dodecahedronGeometry args={[1.18, 1]} />
          <meshPhysicalMaterial
            color="#FFD099"
            emissive="#F58A1F"
            emissiveIntensity={0.12}
            roughness={0.1}
            metalness={0.06}
            ior={1.52}
            reflectivity={0.95}
            envMapIntensity={1.7}
            clearcoat={1}
            clearcoatRoughness={0.06}
            transparent
            opacity={0.74}
          />
        </mesh>

        {/* Warm espresso-amber core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial
            color="#F58A1F"
            emissive="#F58A1F"
            emissiveIntensity={0.35}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>

        {/* Orbital pearl ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.65, 0.032, 20, 96]} />
          <meshStandardMaterial
            color="#FFFCF8"
            roughness={0.2}
            metalness={0.25}
          />
        </mesh>
      </Float>

      <ContactShadows
        position={[0, -1.85, 0]}
        opacity={0.28}
        scale={7}
        blur={2.4}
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
      camera={{ position: [0, 0.25, 4.9], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.9} color="#FFF3E0" />
      <directionalLight position={[4, 6, 4]} intensity={1.8} color="#FFFCF8" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#F58A1F" />

      <Environment resolution={128}>
        <Lightformer
          form="circle"
          intensity={2.6}
          position={[3, 5, 4]}
          scale={5}
          color="#FFFCF8"
        />
        <Lightformer
          form="rect"
          intensity={1.8}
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

      <AmberGlassSculpture pointer={pointer} />
    </Canvas>
  );
}
