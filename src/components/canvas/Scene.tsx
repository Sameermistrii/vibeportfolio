import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Float, 
  MeshTransmissionMaterial, 
  Environment, 
  PerspectiveCamera,
  ContactShadows
} from '@react-three/drei';
import * as THREE from 'three';
import MascotModel from './MascotModel';

function FuturisticCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current || !ringRef.current || !groupRef.current) return;
    const time = state.clock.getElapsedTime();
    
    const scrollY = window.scrollY;
    groupRef.current.position.y = -scrollY * 0.005;
    groupRef.current.rotation.y = scrollY * 0.001;
    
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.3;
    
    ringRef.current.rotation.z = time * 0.1;
    ringRef.current.rotation.x = Math.sin(time * 0.5) * 0.2;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1, 15]} />
          <MeshTransmissionMaterial
            backside
            samples={16}
            thickness={1.5}
            chromaticAberration={0.1}
            anisotropy={0.2}
            distortion={0.6}
            distortionScale={0.8}
            temporalDistortion={0.2}
            color="#c1fffe"
            attenuationDistance={0.5}
            attenuationColor="#c1fffe"
            transmission={1}
          />
        </mesh>
      </Float>

      <group ref={ringRef}>
        {[...Array(4)].map((_, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, (i * Math.PI) / 4]}>
            <torusGeometry args={[2.5 + i * 0.4, 0.005, 16, 100]} />
            <meshStandardMaterial 
              color="#c1fffe" 
              emissive="#c1fffe" 
              emissiveIntensity={3} 
              transparent 
              opacity={0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Rig() {
  const { camera, mouse } = useThree();
  const vec = new THREE.Vector3();

  return useFrame(() => {
    // Smoother, more dynamic camera movement
    camera.position.lerp(vec.set(mouse.x * 3, mouse.y * 3, 8), 0.03);
    camera.lookAt(0, 0, 0);
  });
}

function Particles({ count = 2000 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 30;
      p[i * 3 + 1] = (Math.random() - 0.5) * 30;
      p[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.03} 
        color="#00f2ff" 
        transparent 
        opacity={0.4} 
        sizeAttenuation 
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#030303]">
      <Canvas dpr={[1, 2]}>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={50} />
          
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={2} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#c1fffe" />
          
          <Particles />
          
          <Environment preset="city" />
          <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
          
          <Rig />
          <fog attach="fog" args={['#030303', 5, 30]} />
        </Suspense>
      </Canvas>
    </div>
  );
}
