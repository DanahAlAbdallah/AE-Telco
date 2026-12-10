"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
const GLOBE_RADIUS = 1.5;

// SAMPLE NETWORK LOCATIONS ACROSS FIVE CONTINENTS
const locations = [
  { name: "London", latitude: 51.5, longitude: -0.1 },
  { name: "Paris", latitude: 48.9, longitude: 2.3 },
  { name: "Frankfurt", latitude: 50.1, longitude: 8.7 },
  { name: "Cairo", latitude: 30, longitude: 31.2 },
  { name: "Beirut", latitude: 33.9, longitude: 35.5 },
  { name: "Dubai", latitude: 25.2, longitude: 55.3 },
  { name: "Singapore", latitude: 1.3, longitude: 103.8 },
  { name: "Tokyo", latitude: 35.7, longitude: 139.7 },
  { name: "New York", latitude: 40.7, longitude: -74 },
  { name: "São Paulo", latitude: -23.5, longitude: -46.6 },
  { name: "Johannesburg", latitude: -26.2, longitude: 28 },
];

// CONNECTIONS BETWEEN LOCATIONS
const connections = [
  [0, 1],
  [0, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [0, 8],
  [8, 9],
  [5, 10],
];

// CONVERTS LATITUDE AND LONGITUDE INTO 3D POSITIONS
function getGlobePosition(latitude: number, longitude: number, radius: number) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lon = THREE.MathUtils.degToRad(longitude);

  return new THREE.Vector3(
    -radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon),
  );
}

// CREATES A CURVED ROUTE ABOVE THE EARTH
function createConnection(start: THREE.Vector3, end: THREE.Vector3) {
  const middle = start.clone().add(end).multiplyScalar(0.5);
  middle.normalize().multiplyScalar(GLOBE_RADIUS * 1.25);

  return new THREE.QuadraticBezierCurve3(start, middle, end);
}

function Earth() {
  const earthRef = useRef<THREE.Group>(null);
  const earthTexture = useTexture("/textures/earth.jpg");
  const [opacity, setOpacity] = useState(0);
  useEffect(() => {
    setVisible(true);
  }, [earthTexture]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (earthTexture) {
      setVisible(true);
    }
  }, [earthTexture]);
  // ROTATE THE EARTH AND ITS NETWORK TOGETHER
  useFrame((_, delta) => {
    if (!earthRef.current) return;

    earthRef.current.rotation.y += delta * 0.08;

    const target = 1 - Math.exp(-delta * 1.5);

    earthRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), target);

    setOpacity((current) => THREE.MathUtils.lerp(current, 1, target));
  });

  return (
    <group ref={earthRef} scale={0.85}>
      {/* EARTH SURFACE */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={1}
          metalness={0}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* NETWORK CONNECTIONS */}
      {connections.map(([startIndex, endIndex]) => {
        const start = getGlobePosition(
          locations[startIndex].latitude,
          locations[startIndex].longitude,
          GLOBE_RADIUS * 1.015,
        );

        const end = getGlobePosition(
          locations[endIndex].latitude,
          locations[endIndex].longitude,
          GLOBE_RADIUS * 1.015,
        );

        const curve = createConnection(start, end);

        return (
          <mesh key={`${startIndex}-${endIndex}`}>
            <tubeGeometry args={[curve, 48, 0.006, 8, false]} />
            <meshBasicMaterial color="#E73476" />
          </mesh>
        );
      })}

      {/* NETWORK POINTS */}
      {locations.map((location) => {
        const position = getGlobePosition(
          location.latitude,
          location.longitude,
          GLOBE_RADIUS * 1.025,
        );

        return (
          <mesh key={location.name} position={position}>
            <sphereGeometry args={[0.025, 16, 16]} />
            <meshBasicMaterial color="#E73476" />
          </mesh>
        );
      })}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[5, 5, 5]} intensity={3} color="#E73476" />
      <Stars radius={50} depth={30} count={500} factor={2} fade />
      <Earth />
    </>
  );
}

export default function Globe() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.25]}
        performance={{ min: 0.5 }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
