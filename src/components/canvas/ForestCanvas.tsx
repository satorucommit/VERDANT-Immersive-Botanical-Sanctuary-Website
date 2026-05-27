"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sparkles, Instances, Instance, Sky } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function CameraRig() {
  useFrame((state, delta) => {
    // Read normalized mouse values from CSS variables set by MouseProvider
    const xNorm = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mouse-x-norm") || "0");
    const yNorm = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mouse-y-norm") || "0");

    // Smoothly rotate the camera group
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, xNorm * 2, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 1 + yNorm * 0.5, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function ForestFloor() {
  // Generate random tree positions
  const treeCount = 150;
  const trees = useMemo(() => {
    return Array.from({ length: treeCount }).map(() => ({
      position: [
        (Math.random() - 0.5) * 40,
        0,
        (Math.random() - 0.5) * 40
      ] as [number, number, number],
      scale: 0.5 + Math.random() * 1.5,
      rotation: [0, Math.random() * Math.PI, 0] as [number, number, number]
    }));
  }, []);

  return (
    <Instances limit={treeCount} range={treeCount}>
      <coneGeometry args={[0.5, 3, 5]} />
      <meshStandardMaterial color="#234423" roughness={0.9} />
      {trees.map((props, i) => (
        <Instance key={i} position={props.position} scale={props.scale} rotation={props.rotation} />
      ))}
    </Instances>
  );
}

export function ForestCanvas() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
        <CameraRig />
        <Sky sunPosition={[10, 2, -10]} turbidity={0.1} rayleigh={0.5} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 5, -5]} intensity={1.5} color="#ffd4a3" />
        
        <ForestFloor />
        
        {/* Fireflies / Pollen */}
        <Sparkles 
          count={300} 
          scale={15} 
          size={2} 
          speed={0.4} 
          opacity={0.6} 
          color="#ffebc2" 
        />
        
        {/* Soft fog for depth */}
        <fog attach="fog" args={["#142814", 5, 25]} />
      </Canvas>
    </div>
  );
}
