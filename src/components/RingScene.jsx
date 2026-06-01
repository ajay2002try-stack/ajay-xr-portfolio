import { useEffect, useRef, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';

export const RingScene = memo(function RingScene({ yRotation }) {
  const group = useRef();
  const gltf = useGLTF('/models/ring.glb');

  useEffect(() => {
    gltf.scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material.metalness = 1;
        child.material.roughness = 0.16;
        child.material.envMapIntensity = 2.3;

        // Rendering optimization: disable matrix auto-updates for static child meshes.
        // This prevents Three.js from recalculating internal transforms 60+ times per second.
        child.matrixAutoUpdate = false;
        child.updateMatrix();
      }
    });
  }, [gltf.scene]);

  useFrame((state, delta) => {
    if (!group.current) return;

    const time = state.clock.elapsedTime;

    // Smooth scroll rotation using delta-time damping
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, yRotation.get(), 10, delta);
    
    // Time-based continuous floating (assign directly to prevent phase-lag jitter from damping)
    group.current.position.y = Math.sin(time * 0.8) * 0.08;
    group.current.rotation.x = Math.sin(time * 0.15) * 0.04;
  });

  return (
    <group ref={group} scale={[1.35, 1.35, 1.35]} position={[0, 0, 0]}>
      <Center>
        <primitive object={gltf.scene} />
      </Center>
    </group>
  );
});

useGLTF.preload('/models/ring.glb');
