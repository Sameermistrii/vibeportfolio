import { useRef, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function MascotModel() {
  const group = useRef<THREE.Group>(null);
  
  // Load the model
  const { scene } = useGLTF('/mascot.glb');

  useEffect(() => {
    if (scene) {
      console.log('Mascot scene detected');
      
      // Force visibility and materials
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.visible = true;
          const mesh = child as THREE.Mesh;
          if (mesh.material) {
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            materials.forEach((mat) => {
              if ('transparent' in mat) (mat as any).transparent = false;
              if ('opacity' in mat) (mat as any).opacity = 1;
            });
          }
        }
      });

      // Center and scale the model automatically
      const box = new THREE.Box3().setFromObject(scene);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 5 / (maxDim || 1); 
      scene.scale.setScalar(scale);
      
      const center = box.getCenter(new THREE.Vector3());
      scene.position.x = -center.x * scale;
      scene.position.y = -center.y * scale;
      scene.position.z = -center.z * scale;
    }
  }, [scene]);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.getElapsedTime();
    group.current.rotation.y = time * 0.5;
    group.current.position.y = Math.sin(time * 0.5) * 0.5;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {scene && <primitive object={scene} />}
    </group>
  );
}

useGLTF.preload('/mascot.glb');
