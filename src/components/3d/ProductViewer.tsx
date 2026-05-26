"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import type { ProductTheme } from "@/types";

function ProductMesh({
  theme,
  colorHex,
  type,
}: {
  theme: ProductTheme;
  colorHex: string;
  type: "pants" | "shoes";
}) {
  const groupRef = useRef<THREE.Group>(null);
  const color = new THREE.Color(colorHex);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  const emissive =
    theme === "cyberpunk"
      ? "#00f5ff"
      : theme === "naruto"
        ? "#ff6b00"
        : theme === "samurai"
          ? "#8b0000"
          : "#ffb7c5";

  if (type === "shoes") {
    return (
      <group ref={groupRef}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[1.4, 0.5, 0.9]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={theme === "cyberpunk" ? 0.4 : 0.15}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
        <mesh position={[0.5, 0.1, 0.35]} castShadow>
          <boxGeometry args={[0.5, 0.35, 0.15]} />
          <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[-0.5, 0.1, 0.35]} castShadow>
          <boxGeometry args={[0.5, 0.35, 0.15]} />
          <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.55, -0.1]} castShadow>
          <boxGeometry args={[0.8, 0.6, 0.3]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.2, 1.2, 0.5]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.1}
          metalness={0.2}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[-0.35, 1.1, 0]} castShadow>
        <boxGeometry args={[0.4, 0.8, 0.45]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      <mesh position={[0.35, 1.1, 0]} castShadow>
        <boxGeometry args={[0.4, 0.8, 0.45]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function ProductViewer({
  theme = "sakura",
  colorHex = "#FFB7C5",
  type = "pants",
  className = "",
}: {
  theme?: ProductTheme;
  colorHex?: string;
  type?: "pants" | "shoes";
  className?: string;
}) {
  return (
    <div className={`h-full w-full ${className}`}>
      <Canvas
        camera={{ position: [0, 1.5, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <spotLight
            position={[5, 5, 5]}
            angle={0.3}
            penumbra={1}
            intensity={1.5}
            castShadow
          />
          <pointLight
            position={[-3, 2, -2]}
            color={
              theme === "cyberpunk"
                ? "#00f5ff"
                : theme === "samurai"
                  ? "#ff0000"
                  : "#ffb7c5"
            }
            intensity={2}
          />
          <ProductMesh theme={theme} colorHex={colorHex} type={type} />
          <ContactShadows
            position={[0, -0.5, 0]}
            opacity={0.5}
            scale={5}
            blur={2}
          />
          <Environment preset="night" />
          <OrbitControls
            enableZoom
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
