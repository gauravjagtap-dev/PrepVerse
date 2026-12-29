import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import Planet from './Planet';

export default function SolarSystem({ username }) {
  return (
    <div className='solar-system-container'>
    <Canvas camera={{ position: [0, 0, 35], fov: 60 }}>
      <EffectComposer>
        <Bloom intensity={1.2} luminanceThreshold={0} luminanceSmoothing={0.9} />
      </EffectComposer>

      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0, 0]} intensity={2} />
      <Stars radius={200} depth={50} count={1000} factor={5} saturation={0} fade />

      {/* Sun */}
      <mesh>
        <sphereGeometry args={[3.5, 64, 64]} />
        <meshBasicMaterial color="yellow" />
      </mesh>

      {/* Orbits */}
      {[8, 10, 12, 14, 16].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
          <meshBasicMaterial color="cyan" side={2} transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Planets */}
      <Planet texture="/textures/venus.jpeg" position={[8, 0, -4]} size={0.6} name="Venus" description="Master DSA & interviews." />
      <Planet texture="/textures/earth.jpeg" position={[-10, 0, 6]} size={0.7} name="Earth" description="Learn system design." />
      <Planet texture="/textures/mars.jpeg" position={[11, 0, 7]} size={0.6} name="Mars" description="Grow soft skills." />
      <Planet texture="/textures/jupiter.jpeg" position={[-12, 0, -9]} size={1.3} name="Jupiter" description="Build portfolio projects." />
      <Planet texture="/textures/saturn.jpeg" position={[0, -2, 12]} size={1.1} name="Saturn" description="Optimize your resume." />

      <WelcomeText username={username} />

      <OrbitControls enableZoom={false} />
    </Canvas>
    </div>
  );
}

function WelcomeText({ username }) {
  const textRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (textRef.current) {
      textRef.current.position.y = 7 + Math.sin(t) * 0.2;
    }
  });

  return (
    <Text
      ref={textRef}
      position={[0, 7, 0]}
      fontSize={1}
      color="cyan"
      anchorX="center"
      anchorY="middle"
    >
      {`Hello, ${username}!`}
    </Text>
  );
}
