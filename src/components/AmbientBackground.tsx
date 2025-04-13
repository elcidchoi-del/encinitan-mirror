'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { suspend } from 'suspend-react';

const PARTICLES_COUNT = 2000;

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);
  const { size, viewport } = useThree();
  const aspect = size.width / viewport.width;
  
  // Generate particles with random positions
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(PARTICLES_COUNT * 3);
    const colors = new Float32Array(PARTICLES_COUNT * 3);
    const color = new THREE.Color();
    
    for (let i = 0; i < PARTICLES_COUNT; i++) {
      // Position
      const x = (Math.random() * 2 - 1) * 15;
      const y = (Math.random() * 2 - 1) * 15;
      const z = (Math.random() * 2 - 1) * 10;
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      // Color - muted blue-greens like ocean water
      const r = 0.1 + Math.random() * 0.2; // 0.1-0.3 range
      const g = 0.3 + Math.random() * 0.3; // 0.3-0.6 range
      const b = 0.4 + Math.random() * 0.3; // 0.4-0.7 range
      
      color.setRGB(r, g, b);
      color.toArray(colors, i * 3);
    }
    
    return [positions, colors];
  }, []);

  // Animation loop for particles
  useFrame((state) => {
    const { clock } = state;
    const time = clock.getElapsedTime();
    
    if (ref.current) {
      const positions = ref.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < PARTICLES_COUNT; i++) {
        const i3 = i * 3;
        const x = positions[i3];
        const y = positions[i3 + 1];
        
        // Create a gentle wave motion
        positions[i3 + 1] = y + Math.sin(time * 0.2 + x * 0.1) * 0.01;
        positions[i3] = x + Math.cos(time * 0.1 + y * 0.1) * 0.01;
      }
      
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3}>
      <PointMaterial
        transparent
        vertexColors
        size={0.15 * aspect}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

interface AmbientBackgroundProps {
  className?: string;
}

export default function AmbientBackground({ className = '' }: AmbientBackgroundProps) {
  return (
    <div className={`fixed inset-0 -z-10 opacity-80 pointer-events-none ${className} bg-blue-50`}>
      <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-blue-500">
        <p>Ambient Background is active</p>
      </div>
      <Canvas camera={{ position: [0, 0, 10], fov: 40 }}>
        <fog attach="fog" args={['#F6F3EF', 10, 30]} />
        <ambientLight intensity={0.5} />
        <ParticleField />
      </Canvas>
    </div>
  );
} 