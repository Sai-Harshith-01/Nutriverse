import React, { useRef, useState, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import { useSpring, animated } from '@react-spring/three';

const FoodItem3D = ({
 imagePath,
 color = "#6d8c6d",
 scale = 1.5,
 rotationSpeed = 1,
 floatIntensity = 1,
 onHover = () => { },
 onUnhover = () => { },
 onClick = () => { }
}) => {
 const meshRef = useRef();
 const [hovered, setHovered] = useState(false);
 const texture = useLoader(TextureLoader, imagePath);

 // Smooth floating and scaling with spring
 const { springScale, glowIntensity } = useSpring({
  springScale: hovered ? scale * 1.2 : scale,
  glowIntensity: hovered ? 1.5 : 0.5,
  config: { mass: 1, tension: 280, friction: 60 }
 });

 useFrame((state) => {
  if (!meshRef.current) return;

  const time = state.clock.getElapsedTime();

  // Smooth Rotation
  meshRef.current.rotation.y = time * 0.4 * rotationSpeed;

  // Floating movement
  meshRef.current.position.y = Math.sin(time * 1.5) * 0.2 * floatIntensity;
 });

 return (
  <animated.mesh
   ref={meshRef}
   scale={springScale}
   onPointerOver={() => {
    setHovered(true);
    onHover();
    document.body.style.cursor = 'pointer';
   }}
   onPointerOut={() => {
    setHovered(false);
    onUnhover();
    document.body.style.cursor = 'auto';
   }}
   onClick={(e) => {
    e.stopPropagation();
    onClick();
   }}
  >
   <planeGeometry args={[1, 1]} />
   <meshStandardMaterial
    map={texture}
    transparent={true}
    roughness={0.3}
    metalness={0.2}
    emissive={color}
    emissiveIntensity={glowIntensity}
   />

   {/* Soft shadow below */}
   <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
    <planeGeometry args={[0.8, 0.8]} />
    <meshBasicMaterial
     color="#000000"
     transparent={true}
     opacity={hovered ? 0.3 : 0.15}
    />
   </mesh>
  </animated.mesh>
 );
};

export default FoodItem3D;
