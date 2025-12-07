'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

function Ring() {
  const ringRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringRef.current) {
      // Slow, subtle rotation
      ringRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });
  
  return (
    <Float
      speed={1}
      rotationIntensity={0.2}
      floatIntensity={0.3}
    >
      <group ref={ringRef}>
        {/* Main ring band */}
        <mesh>
          <torusGeometry args={[1, 0.08, 32, 100]} />
          <meshStandardMaterial
            color="#D4AF6A"
            metalness={1}
            roughness={0.15}
            envMapIntensity={1.5}
          />
        </mesh>
        
        {/* Diamond centerpiece */}
        <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 4, 0, 0]}>
          <octahedronGeometry args={[0.25, 0]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0}
            roughness={0}
            transmission={0.9}
            thickness={0.5}
            ior={2.4}
            envMapIntensity={3}
          />
        </mesh>
        
        {/* Small accent stones */}
        {[...Array(6)].map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const x = Math.cos(angle) * 1;
          const z = Math.sin(angle) * 1;
          return (
            <mesh key={i} position={[x, 0.1, z]} scale={0.03}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshPhysicalMaterial
                color="#ffffff"
                metalness={0}
                roughness={0}
                transmission={0.8}
                ior={2.4}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

export default function HeroProduct3D() {
  return (
    <Canvas
      camera={{ position: [0, 2, 5], fov: 35 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Warm, low-key lighting */}
      <ambientLight intensity={0.2} />
      <spotLight
        position={[5, 10, 5]}
        intensity={1}
        angle={0.3}
        penumbra={1}
        color="#F5E6C8"
        castShadow
      />
      <spotLight
        position={[-5, 5, -5]}
        intensity={0.5}
        angle={0.5}
        penumbra={1}
        color="#B76E79"
      />
      
      {/* Environment for reflections */}
      <Environment preset="night" />
      
      {/* The ring */}
      <Ring />
    </Canvas>
  );
}
