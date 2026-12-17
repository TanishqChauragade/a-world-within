'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { LOCATIONS } from '@/data/worldData';
import { useWorldStore } from '@/store/useWorldStore';

export default function MindPalace() {
  const selectLocation = useWorldStore((s) => s.selectLocation);
  const vortexRef = useRef<THREE.Mesh>(null);
  const nodes = useMemo(() => LOCATIONS.filter((l) => l.world === 'mind'), []);

  useFrame((state) => {
    if (vortexRef.current) {
      vortexRef.current.rotation.z = state.clock.elapsedTime * 0.14;
    }
  });

  return (
    <group>
      <mesh ref={vortexRef} position={[0, 3.5, -13]} rotation={[0.15, 0, 0]}>
        <torusGeometry args={[6.8, 0.35, 16, 64]} />
        <meshStandardMaterial
          color="#C6A36B"
          emissive="#4A7EA8"
          emissiveIntensity={1.2}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      {Array.from({ length: 14 }).map((_, i) => (
        <Float key={i} speed={1.2} rotationIntensity={0.05} floatIntensity={0.25}>
          <mesh
            castShadow
            position={[-6 + i * 0.9, -1.2 + i * 0.42, Math.sin(i * 0.45) * 3.2]}
            rotation={[0, i * 0.14, 0]}
          >
            <boxGeometry args={[1.4, 0.24, 0.95]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#D9C398' : '#654838'}
              roughness={0.55}
              metalness={0.15}
            />
          </mesh>
        </Float>
      ))}

      {[-8.8, -6.2].map((x, idx) => (
        <mesh key={idx} position={[x, 2.2, -3.5]} castShadow>
          <cylinderGeometry args={[0.32, 0.38, 4.4, 16]} />
          <meshStandardMaterial color="#E5D7BF" roughness={0.65} />
        </mesh>
      ))}

      {nodes.map((n) => (
        <Float key={n.id} speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
          <group
            position={n.pos}
            onClick={(e) => {
              e.stopPropagation();
              selectLocation(n);
            }}
            onPointerOver={() => (document.body.style.cursor = 'pointer')}
            onPointerOut={() => (document.body.style.cursor = 'auto')}
          >
            <mesh>
              <octahedronGeometry args={[1.25, 0]} />
              <meshStandardMaterial
                color={n.color}
                emissive={n.color}
                emissiveIntensity={0.45}
                metalness={0.6}
                roughness={0.2}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.85, 0.045, 8, 48]} />
              <meshStandardMaterial color="#C6A36B" metalness={0.8} roughness={0.2} />
            </mesh>
            <Html position={[0, 2.25, 0]} center distanceFactor={28}>
              <button
                onClick={() => selectLocation(n)}
                className="world-badge whitespace-nowrap rounded-full px-3 py-1 text-left transition hover:scale-105"
              >
                <div className="font-serif text-[12px] font-semibold text-ivory">{n.name}</div>
                <div className="text-[9px] text-sunlight">{n.subtitle}</div>
              </button>
            </Html>
          </group>
        </Float>
      ))}

      <Sparkles count={160} scale={[28, 16, 28]} size={2.6} speed={0.35} color="#E8C58A" />
    </group>
  );
}
