'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { LOCATIONS, WorldLocation } from '@/data/worldData';
import { useWorldStore } from '@/store/useWorldStore';
import { waterFragmentShader, waterVertexShader } from '@/shaders/waterShader';

export default function PhysicalWorld() {
  const selectLocation = useWorldStore((s) => s.selectLocation);
  const lighting = useWorldStore((s) => s.lighting);
  const walkMode = useWorldStore((s) => s.walkMode);
  const trainRef = useRef<THREE.Group>(null);
  const avatarRef = useRef<THREE.Group>(null);
  const waterMatRef = useRef<THREE.ShaderMaterial>(null);
  const trainAngle = useRef(0);

  const waterUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color('#1F465C') },
      uShallowColor: { value: new THREE.Color('#47809B') },
      uSunColor: { value: new THREE.Color('#E8C58A') }
    }),
    []
  );

  const districts = useMemo(() => LOCATIONS.filter((l) => l.world === 'physical'), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (waterMatRef.current) {
      waterMatRef.current.uniforms.uTime.value = t;
      waterMatRef.current.uniforms.uSunColor.value.set(
        lighting === 'sunset' ? '#FF9461' : lighting === 'midnight' ? '#8EB6DE' : '#E8C58A'
      );
    }
    if (trainRef.current) {
      trainAngle.current += delta * 0.22;
      const r = 10.6;
      trainRef.current.position.set(
        Math.cos(trainAngle.current) * r,
        0.55,
        Math.sin(trainAngle.current) * r
      );
      trainRef.current.rotation.y = -trainAngle.current;
    }
    if (avatarRef.current && walkMode) {
      avatarRef.current.position.y = 1.45 + Math.abs(Math.sin(t * 6)) * 0.08;
    }
  });

  const renderBuilding = (d: WorldLocation) => (
    <group
      key={d.id}
      position={d.pos}
      onClick={(e) => {
        e.stopPropagation();
        selectLocation(d);
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      <mesh receiveShadow castShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.65, 1.85, 0.3, 8]} />
        <meshStandardMaterial color="#433831" roughness={0.85} />
      </mesh>

      {d.id === 'cloud' ? (
        <>
          <mesh castShadow position={[0, 2.2, 0]}>
            <boxGeometry args={[1.4, 4.1, 1.4]} />
            <meshStandardMaterial color="#5E85A8" metalness={0.4} roughness={0.25} />
          </mesh>
          <mesh position={[0, 2.3, 0]}>
            <boxGeometry args={[1.0, 3.0, 1.46]} />
            <meshStandardMaterial color="#F6D594" emissive="#E8B566" emissiveIntensity={0.85} />
          </mesh>
        </>
      ) : d.id === 'music' ? (
        <>
          <mesh castShadow position={[0, 1.0, 0]}>
            <boxGeometry args={[2.0, 1.5, 1.6]} />
            <meshStandardMaterial color={d.color} roughness={0.65} />
          </mesh>
          <mesh position={[0, 1.9, 0.5]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.85, 0.85, 0.14, 24]} />
            <meshStandardMaterial color="#18181B" roughness={0.3} />
          </mesh>
        </>
      ) : d.id === 'horizon' ? (
        <>
          <mesh castShadow position={[-0.75, 1.2, 0]}>
            <boxGeometry args={[0.35, 2.2, 0.35]} />
            <meshStandardMaterial color="#C6A36B" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh castShadow position={[0.75, 1.2, 0]}>
            <boxGeometry args={[0.35, 2.2, 0.35]} />
            <meshStandardMaterial color="#C6A36B" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh castShadow position={[0, 2.4, 0]}>
            <boxGeometry args={[2.1, 0.3, 0.45]} />
            <meshStandardMaterial color="#C6A36B" metalness={0.5} roughness={0.35} />
          </mesh>
        </>
      ) : (
        <>
          <mesh castShadow receiveShadow position={[0, 1.0, 0]}>
            <boxGeometry args={[1.95, 1.5, 1.7]} />
            <meshStandardMaterial color={d.color} roughness={0.65} />
          </mesh>
          <mesh castShadow position={[0, 2.15, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[1.7, 1.0, 4]} />
            <meshStandardMaterial color="#3A2D24" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.65, 0.87]}>
            <boxGeometry args={[0.42, 0.72, 0.08]} />
            <meshStandardMaterial color="#F6D594" emissive="#E8B566" emissiveIntensity={0.85} />
          </mesh>
        </>
      )}

      <Html position={[0, d.id === 'cloud' ? 4.9 : 3.25, 0]} center distanceFactor={28}>
        <button
          onClick={() => selectLocation(d)}
          className="world-badge whitespace-nowrap rounded-full px-3 py-1 text-left transition hover:scale-105 hover:border-sunlight"
        >
          <div className="font-serif text-[12px] font-semibold leading-tight text-ivory">{d.name}</div>
          <div className="text-[9px] tracking-wide text-sunlight">{d.subtitle}</div>
        </button>
      </Html>
    </group>
  );

  return (
    <group>
      <mesh receiveShadow position={[0, -0.6, 0]}>
        <cylinderGeometry args={[13.5, 16.5, 2.2, 48]} />
        <meshStandardMaterial color="#3B5943" roughness={0.92} />
      </mesh>
      <mesh receiveShadow position={[0, 1.6, -2.5]}>
        <cylinderGeometry args={[8.5, 11.2, 2.6, 40]} />
        <meshStandardMaterial color="#44644B" roughness={0.9} />
      </mesh>
      <mesh receiveShadow position={[0.2, 4.1, -6.4]}>
        <cylinderGeometry args={[4.5, 6.8, 3.0, 32]} />
        <meshStandardMaterial color="#4E6659" roughness={0.92} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
        <planeGeometry args={[95, 95, 64, 64]} />
        <shaderMaterial
          ref={waterMatRef}
          vertexShader={waterVertexShader}
          fragmentShader={waterFragmentShader}
          uniforms={waterUniforms}
          transparent
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.48, 0]}>
        <torusGeometry args={[10.6, 0.16, 8, 64]} />
        <meshStandardMaterial color="#6F675E" roughness={0.9} />
      </mesh>
      <group ref={trainRef}>
        <mesh castShadow position={[0, 0.35, 0]}>
          <boxGeometry args={[0.68, 0.55, 1.3]} />
          <meshStandardMaterial color="#9E3127" metalness={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.72, 0.36]}>
          <cylinderGeometry args={[0.1, 0.12, 0.35, 8]} />
          <meshStandardMaterial color="#27272A" />
        </mesh>
      </group>

      <Float speed={1.5} floatIntensity={0.1}>
        <group ref={avatarRef} position={[-1.6, 1.45, 2.2]}>
          <mesh castShadow position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.24, 0.3, 0.85, 12]} />
            <meshStandardMaterial color="#2A6478" roughness={0.55} />
          </mesh>
          <mesh castShadow position={[0, 1.15, 0]}>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshStandardMaterial color="#C68E65" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <sphereGeometry args={[0.23, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color="#18181B" roughness={0.7} />
          </mesh>
        </group>
      </Float>

      {districts.map(renderBuilding)}
    </group>
  );
}
