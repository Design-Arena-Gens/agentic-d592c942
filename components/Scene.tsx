"use client";

import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

function Banana() {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-1.4, -0.1, 0.0),
          new THREE.Vector3(-0.8, 0.35, 0.06),
          new THREE.Vector3(0.1, 0.45, 0.0),
          new THREE.Vector3(1.2, 0.05, -0.05)
        ],
        false,
        "catmullrom",
        0.6
      ),
    []
  );

  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 400, 0.22, 64, false), [curve]);

  return (
    <group rotation={[0.2, 0.25, -0.1]} position={[0, 0.12, 0]}>
      <mesh geometry={geometry} castShadow>
        <meshPhysicalMaterial
          transmission={1}
          thickness={0.7}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.12}
          ior={1.45}
          attenuationColor={"#ffd34d"}
          attenuationDistance={0.9}
          color={"#f6d25f"}
          metalness={0}
          reflectivity={1}
        />
      </mesh>
      <mesh geometry={geometry}>
        <meshBasicMaterial color={"#ffd34d"} toneMapped={false} transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function CuttingBoard() {
  return (
    <mesh position={[0, -0.3, 0]} receiveShadow>
      <boxGeometry args={[6, 0.2, 4]} />
      <meshPhysicalMaterial color={"#6e4b2e"} roughness={0.75} metalness={0.02} clearcoat={0.1} clearcoatRoughness={0.4} />
    </mesh>
  );
}

function KnifeAndHand() {
  const metal = (
    <meshStandardMaterial color={"#cfd3d7"} metalness={1} roughness={0.2} />
  );
  const black = (
    <meshStandardMaterial color={"#0a0a0a"} metalness={0.2} roughness={0.6} />
  );

  return (
    <group position={[0.1, 0.85, 0]} rotation={[0.0, -0.2, -0.15]}>
      {/* Blade */}
      <mesh castShadow position={[0.3, 0, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.16]} />
        {metal}
      </mesh>
      {/* Tip */}
      <mesh castShadow position={[1.25, 0, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.085, 0.28, 16]} />
        {metal}
      </mesh>
      {/* Handle */}
      <mesh castShadow position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 0.8, 24]} />
        <meshStandardMaterial color={"#3b3b3b"} metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Guard */}
      <mesh castShadow position={[-0.35, 0, 0]}>
        <boxGeometry args={[0.08, 0.14, 0.22]} />
        {metal}
      </mesh>

      {/* Gloved hand silhouette (stylized) */}
      <group position={[-1.1, -0.05, 0]} rotation={[0, 0.2, 0.15]}>
        <mesh castShadow position={[0.0, 0.0, 0]}>
          <sphereGeometry args={[0.28, 24, 24]} />
          {black}
        </mesh>
        <mesh castShadow position={[0.18, -0.05, 0.18]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.35, 16]} />
          {black}
        </mesh>
        <mesh castShadow position={[0.22, -0.05, -0.12]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.35, 16]} />
          {black}
        </mesh>
        <mesh castShadow position={[0.1, 0.02, 0.0]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.34, 16]} />
          {black}
        </mesh>
      </group>
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas
      shadows
      gl={{ antialias: true }}
      camera={{ position: [2.3, 1.7, 3.2], fov: 35, near: 0.1, far: 50 }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.outputColorSpace = THREE.SRGBColorSpace as any;
        scene.background = new THREE.Color("#2a1e12");
      }}
      dpr={[1, 2]}
    >
      {/* Background ambience plane (for subtle gradients) */}
      <mesh position={[0, -2, -6]}>
        <planeGeometry args={[20, 12]} />
        <meshBasicMaterial color={"#3a2615"} />
      </mesh>

      {/* Key studio lights */}
      <group>
        <spotLight
          position={[5, 6, 4]}
          angle={0.35}
          penumbra={0.6}
          intensity={2.2}
          color={"#fff6e1"}
          castShadow
        />
        <spotLight position={[-4, 5, 2]} angle={0.45} penumbra={0.7} intensity={1.3} color={"#ffd599"} />
        <directionalLight position={[0, 4, -3]} intensity={0.8} color={"#ffe0aa"} />
      </group>

      <Environment preset="studio" />

      <CuttingBoard />
      <Banana />
      <KnifeAndHand />

      <ContactShadows position={[0, -0.19, 0]} opacity={0.45} scale={10} blur={3.2} far={2.5} />

      <EffectComposer>
        <Bloom intensity={0.8} luminanceThreshold={0.2} luminanceSmoothing={0.35} mipmapBlur />
        <DepthOfField focusDistance={0.015} focalLength={0.035} bokehScale={3.5} height={800} />
        <Vignette eskil={false} offset={0.25} darkness={0.7} />
      </EffectComposer>
    </Canvas>
  );
}
