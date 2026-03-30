import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const Particles = ({ count = 500 }) => {
  const mesh = useRef();
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      const factor = Math.random() * 2;
      const speed = Math.random() * 0.05 + 0.01;
      temp.push({ x, y, z, factor, speed, t: Math.random() * 100 });
    }
    return temp;
  }, [count]);

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { t, factor, speed, x, y, z } = particle;
      t = particle.t += speed;
      const s = Math.cos(t) * factor;
      dummy.position.set(
        x + Math.sin(t) * factor,
        y + Math.cos(t) * factor,
        z + Math.cos(t) * factor
      );
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      if(mesh.current) {
         mesh.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if(mesh.current) {
        mesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.03, 16, 16]} />
      <meshStandardMaterial color="#0ea5e9" roughness={0.2} emissive="#0ea5e9" emissiveIntensity={0.5} />
    </instancedMesh>
  );
};

export default function CanvasBackground() {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#0ea5e9" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[2, 64, 64]} position={[5, 2, -6]}>
            <MeshDistortMaterial color="#050505" attach="material" distort={0.5} speed={2} roughness={0.1} metalness={0.9} emissive="#0ea5e9" emissiveIntensity={0.2} />
          </Sphere>
        </Float>
        
        <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
          <Sphere args={[1.8, 64, 64]} position={[-4, -3, -8]}>
            <MeshDistortMaterial color="#050505" attach="material" distort={0.6} speed={3} roughness={0.2} metalness={0.8} emissive="#8b5cf6" emissiveIntensity={0.2} />
          </Sphere>
        </Float>

        <Particles count={400} />
      </Canvas>
    </div>
  );
}
