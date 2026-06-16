"use client";

import { Float, Line, Points, PointMaterial, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NeuralCore() {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    return Array.from({ length: 76 }, (_, i) => {
      const radius = 1.7 + Math.sin(i * 1.7) * 0.5;
      const phi = Math.acos(1 - 2 * ((i + 0.5) / 76));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return new THREE.Vector3(
        Math.cos(theta) * Math.sin(phi) * radius,
        Math.sin(theta) * Math.sin(phi) * radius,
        Math.cos(phi) * radius
      );
    });
  }, []);

  const positions = useMemo(() => {
    const array = new Float32Array(points.length * 3);
    points.forEach((point, index) => {
      array[index * 3] = point.x;
      array[index * 3 + 1] = point.y;
      array[index * 3 + 2] = point.z;
    });
    return array;
  }, [points]);

  const lines = useMemo(() => {
    return points
      .map((point, index) => {
        const next = points[(index + 7) % points.length];
        return [point, next] as [THREE.Vector3, THREE.Vector3];
      })
      .slice(0, 58);
  }, [points]);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.08 + pointer.x * 0.18;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.22) * 0.08 + pointer.y * 0.12;
  });

  return (
    <group ref={group}>
      <Points positions={positions} stride={3}>
        <PointMaterial transparent color="#58d5ff" size={0.045} sizeAttenuation depthWrite={false} />
      </Points>
      {lines.map(([start, end], index) => (
        <Line
          key={index}
          points={[start, end]}
          color={index % 3 === 0 ? "#56f0a6" : "#8fb7ff"}
          lineWidth={0.6}
          transparent
          opacity={0.24}
        />
      ))}
      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.62, 1]} />
          <meshStandardMaterial color="#0b1220" emissive="#123c55" wireframe transparent opacity={0.46} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.75} floatIntensity={0.65}>
        <mesh position={[-1.9, 1.15, -0.25]} rotation={[0.4, 0.2, 0.7]}>
          <torusKnotGeometry args={[0.23, 0.065, 90, 12]} />
          <meshStandardMaterial color="#58d5ff" emissive="#0d5d7a" roughness={0.25} metalness={0.55} transparent opacity={0.76} />
        </mesh>
      </Float>
      <Float speed={1.45} rotationIntensity={0.55} floatIntensity={0.5}>
        <mesh position={[2.05, -1.05, -0.35]}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial color="#9b7cff" emissive="#32136a" roughness={0.2} metalness={0.65} transparent opacity={0.7} />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingRig() {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.2) * 0.08;
    ref.current.position.x = pointer.x * 0.22;
    ref.current.position.y = pointer.y * 0.16;
  });

  return (
    <group ref={ref}>
      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh position={[-3.2, -1.5, -1.6]} rotation={[0.3, 0.8, 0.2]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial color="#101827" emissive="#123c55" wireframe transparent opacity={0.42} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.7} floatIntensity={0.6}>
        <mesh position={[3.25, 1.55, -1.4]} rotation={[0.1, 0.8, 1.1]}>
          <dodecahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#111827" emissive="#3f2a80" wireframe transparent opacity={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

export function NeuralScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-80">
      <Canvas camera={{ position: [0, 0, 5], fov: 52 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} />
        <pointLight position={[4, 4, 4]} intensity={18} color="#58d5ff" />
        <pointLight position={[-4, -2, 3]} intensity={10} color="#9b7cff" />
        <Stars radius={8} depth={6} count={550} factor={2.6} saturation={0} fade speed={0.35} />
        <FloatingRig />
        <NeuralCore />
      </Canvas>
    </div>
  );
}
