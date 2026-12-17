'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import PhysicalWorld from './PhysicalWorld';
import MindPalace from './MindPalace';
import { useWorldStore } from '@/store/useWorldStore';
import { skyFragmentShader, skyVertexShader } from '@/shaders/skyShader';
import { useMemo } from 'react';
import * as THREE from 'three';

export default function WorldCanvas() {
  const activeWorld = useWorldStore((s) => s.activeWorld);
  const lighting = useWorldStore((s) => s.lighting);

  const skyUniforms = useMemo(
    () => ({
      uTopColor: {
        value: new THREE.Color(
          activeWorld === 'mind' ? '#0C1628' : lighting === 'sunset' ? '#2A1D33' : lighting === 'midnight' ? '#0B1320' : '#182840'
        )
      },
      uHorizonColor: {
        value: new THREE.Color(
          activeWorld === 'mind' ? '#284C72' : lighting === 'sunset' ? '#CC6D4A' : lighting === 'midnight' ? '#1E3148' : '#E3B474'
        )
      },
      uBottomColor: { value: new THREE.Color('#14202E') }
    }),
    [activeWorld, lighting]
  );

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [19, 13, 22], fov: 44 }}
      className="fixed inset-0 z-0"
    >
      <mesh>
        <sphereGeometry args={[75, 32, 32]} />
        <shaderMaterial
          side={THREE.BackSide}
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
          uniforms={skyUniforms}
        />
      </mesh>

      <Stars radius={58} depth={30} count={2200} factor={3.2} fade speed={0.4} />
      <hemisphereLight args={['#FFE6BD', '#243447', lighting === 'midnight' ? 0.5 : 1.0]} />
      <directionalLight
        castShadow
        position={[18, 24, 14]}
        intensity={lighting === 'midnight' ? 0.85 : 2.1}
        color={lighting === 'sunset' ? '#FF9461' : '#E8C58A'}
        shadow-mapSize={[2048, 2048]}
      />

      {activeWorld === 'physical' ? <PhysicalWorld /> : <MindPalace />}

      <OrbitControls
        enableDamping
        dampingFactor={0.06}
        maxPolarAngle={Math.PI / 2.08}
        minDistance={7}
        maxDistance={46}
      />
    </Canvas>
  );
}
