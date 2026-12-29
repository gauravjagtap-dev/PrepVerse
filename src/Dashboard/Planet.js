import React, { useRef, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import { Text, Html } from '@react-three/drei';

export default function Planet({ texture, position, size, name, description }) {
  const planetRef = useRef();
  const groupRef = useRef();
  const planetTexture = useLoader(TextureLoader, texture);

  const [hovered, setHovered] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    planetRef.current.rotation.y += 0.01;
    groupRef.current.position.y = position[1] + Math.sin(t * 2) * 0.4;
  });

  const handleHover = () => {
    setHovered(true);
    setShowPanel(true);
  };

  const handleOut = () => {
    setHovered(false);
    setShowPanel(false);
  };

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={planetRef}
        scale={hovered ? 1.2 : 1}
        onPointerOver={handleHover}
        onPointerOut={handleOut}
        onClick={() => setShowPanel(true)}
      >
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          map={planetTexture}
          emissive={hovered ? 'cyan' : 'black'}
          emissiveIntensity={hovered ? 0.4 : 0}
        />
      </mesh>

      <Text
        position={[0, size + 0.8, 0]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>

      {showPanel && (
        <Html position={[0, size + 1.7, 0]}>
          <div className="hologram-panel">
            <h3>{name}</h3>
            <p>{description}</p>
            <style>{`
              .hologram-panel {
                background: rgba(0, 255, 255, 0.1);
                border: 2px solid cyan;
                padding: 20px 30px;
                border-radius: 15px;
                backdrop-filter: blur(8px);
                color: white;
                text-align: center;
                max-width: 300px;
                animation: fadeScaleIn 0.4s ease forwards, glowPulse 2s infinite alternate;
                box-shadow: 0 0 15px cyan;
                position: relative;
              }
              @keyframes fadeScaleIn {
                0% { opacity: 0; transform: scale(0.6); }
                100% { opacity: 1; transform: scale(1); }
              }
              @keyframes glowPulse {
                0% { box-shadow: 0 0 10px cyan; }
                100% { box-shadow: 0 0 25px cyan; }
              }
            `}</style>
          </div>
        </Html>
      )}
    </group>
  );
}
