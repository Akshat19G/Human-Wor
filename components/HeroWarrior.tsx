"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useMemo, useRef } from "react";
import type { Mesh, Group } from "three";

function ArmorPlate({
  position,
  scale,
  color = "#141414"
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} metalness={0.86} roughness={0.24} />
    </mesh>
  );
}

function RedLight({
  position,
  scale,
  intensity = 2.8
}: {
  position: [number, number, number];
  scale: [number, number, number];
  intensity?: number;
}) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ff2d2d" emissive="#ff2d2d" emissiveIntensity={intensity} />
    </mesh>
  );
}

function Eye({
  position
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh scale={[0.13, 0.072, 0.035]}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshStandardMaterial color="#ffeded" emissive="#ff2d2d" emissiveIntensity={4.6} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0, 0.028]} scale={[0.045, 0.026, 0.01]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial color="#3a0000" />
      </mesh>
    </group>
  );
}

function Helmet() {
  return (
    <group>
      <mesh position={[0, 0.23, 0.02]} scale={[0.9, 0.33, 0.66]}>
        <coneGeometry args={[1, 0.85, 4]} />
        <meshStandardMaterial color="#171717" metalness={0.98} roughness={0.16} />
      </mesh>
      <ArmorPlate position={[0, 0.66, 0]} scale={[0.14, 0.72, 0.18]} color="#242424" />
      <RedLight position={[0, 0.83, 0.1]} scale={[0.055, 0.48, 0.035]} intensity={3.4} />
      <ArmorPlate position={[-0.58, 0.07, 0.06]} scale={[0.18, 0.58, 0.42]} color="#101010" />
      <ArmorPlate position={[0.58, 0.07, 0.06]} scale={[0.18, 0.58, 0.42]} color="#101010" />
      <mesh position={[-0.76, 0.34, -0.01]} rotation={[0, 0, 0.42]} scale={[0.1, 0.72, 0.12]}>
        <coneGeometry args={[1, 1, 4]} />
        <meshStandardMaterial color="#262626" metalness={0.94} roughness={0.18} />
      </mesh>
      <mesh position={[0.76, 0.34, -0.01]} rotation={[0, 0, -0.42]} scale={[0.1, 0.72, 0.12]}>
        <coneGeometry args={[1, 1, 4]} />
        <meshStandardMaterial color="#262626" metalness={0.94} roughness={0.18} />
      </mesh>
    </group>
  );
}

function Sword() {
  return (
    <group position={[1.94, -0.04, -0.08]} rotation={[0.08, 0.02, -0.2]}>
      <mesh position={[0, -0.9, 0]} scale={[0.12, 0.74, 0.12]}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial color="#151515" metalness={0.9} roughness={0.22} />
      </mesh>
      <RedLight position={[0, -0.9, 0.12]} scale={[0.055, 0.58, 0.035]} intensity={2.4} />
      <mesh position={[0, -0.12, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.1, 0.72, 0.08]}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial color="#2b2b2b" metalness={0.95} roughness={0.16} />
      </mesh>
      <mesh position={[0, 1.02, 0]} scale={[0.12, 2.35, 0.075]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#d8d8d8" metalness={0.98} roughness={0.12} />
      </mesh>
      <mesh position={[0, 1.02, 0.056]} scale={[0.035, 2.18, 0.03]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff2d2d" emissive="#ff2d2d" emissiveIntensity={2.8} />
      </mesh>
      <mesh position={[0, 2.27, 0]} scale={[0.13, 0.28, 0.075]}>
        <coneGeometry args={[1, 1, 4]} />
        <meshStandardMaterial color="#f2f2f2" metalness={0.98} roughness={0.1} />
      </mesh>
    </group>
  );
}

function WarriorModel() {
  const group = useRef<Group>(null);
  const head = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const chest = useRef<Mesh>(null);
  const seed = useMemo(() => Math.random() * 10, []);

  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime();
    const breath = Math.sin(elapsed * 1.8 + seed) * 0.035;

    if (group.current) {
      group.current.rotation.y = pointer.x * 0.18;
      group.current.rotation.x = -pointer.y * 0.05;
      group.current.position.y = breath;
    }

    if (head.current) {
      head.current.rotation.y = pointer.x * 0.36;
      head.current.rotation.x = -pointer.y * 0.22;
    }

    if (eyes.current) {
      eyes.current.position.x = pointer.x * 0.025;
      eyes.current.position.y = pointer.y * 0.018;
    }

    if (chest.current) {
      chest.current.scale.setScalar(1 + Math.max(0, breath) * 0.9);
    }
  });

  return (
    <group ref={group} position={[0.35, -0.65, 0]} rotation={[0.02, -0.18, 0]}>
      <group ref={head} position={[0, 1.76, 0]}>
        <mesh scale={[0.76, 0.62, 0.58]}>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#151515" metalness={0.96} roughness={0.18} />
        </mesh>
        <Helmet />
        <ArmorPlate position={[0, 0.03, 0.56]} scale={[0.66, 0.08, 0.045]} color="#080808" />
        <group ref={eyes}>
          <Eye position={[-0.24, 0.06, 0.6]} />
          <Eye position={[0.24, 0.06, 0.6]} />
        </group>
        <ArmorPlate position={[0, -0.36, 0.46]} scale={[0.52, 0.14, 0.08]} color="#080808" />
        <ArmorPlate position={[-0.36, -0.24, 0.38]} scale={[0.15, 0.36, 0.12]} color="#111111" />
        <ArmorPlate position={[0.36, -0.24, 0.38]} scale={[0.15, 0.36, 0.12]} color="#111111" />
      </group>

      <mesh position={[0, 0.78, 0]} scale={[1.24, 1.38, 0.52]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#101010" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={chest} position={[0, 0.9, 0.49]} scale={[0.42, 0.72, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff2d2d" emissive="#ff2d2d" emissiveIntensity={2.3} />
      </mesh>
      <RedLight position={[0, 0.23, 0.48]} scale={[1.05, 0.055, 0.05]} />

      <ArmorPlate position={[-1.0, 0.9, 0]} scale={[0.72, 0.42, 0.46]} />
      <ArmorPlate position={[1.0, 0.9, 0]} scale={[0.72, 0.42, 0.46]} />
      <ArmorPlate position={[-1.42, 0.13, 0]} scale={[0.42, 1.08, 0.38]} />
      <ArmorPlate position={[1.42, 0.13, 0]} scale={[0.42, 1.08, 0.38]} />
      <RedLight position={[-1.39, 0.58, 0.28]} scale={[0.34, 0.04, 0.05]} />
      <RedLight position={[1.39, 0.58, 0.28]} scale={[0.34, 0.04, 0.05]} />
      <ArmorPlate position={[1.7, -0.36, 0]} scale={[0.34, 0.82, 0.32]} color="#111111" />
      <Sword />

      <ArmorPlate position={[-0.43, -0.9, 0]} scale={[0.42, 1.36, 0.4]} />
      <ArmorPlate position={[0.43, -0.9, 0]} scale={[0.42, 1.36, 0.4]} />
      <RedLight position={[-0.43, -0.4, 0.28]} scale={[0.25, 0.045, 0.05]} />
      <RedLight position={[0.43, -0.4, 0.28]} scale={[0.25, 0.045, 0.05]} />
    </group>
  );
}

function Particles() {
  const points = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.getElapsedTime() * 0.04;
      points.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.06;
    }
  });

  const particles = useMemo(
    () =>
      Array.from({ length: 54 }, (_, index) => ({
        position: [
          Math.sin(index * 12.989) * 5.5,
          Math.cos(index * 7.177) * 3.4,
          -1.2 - (index % 9) * 0.42
        ] as [number, number, number],
        scale: 0.012 + (index % 5) * 0.004
      })),
    []
  );

  return (
    <group ref={points}>
      {particles.map((particle, index) => (
        <mesh key={index} position={particle.position} scale={particle.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color={index % 3 === 0 ? "#ff4545" : "#ffffff"} transparent opacity={0.64} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroWarrior() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const copyX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const copyY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  return (
    <section
      className="hero-stage"
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - bounds.left) / bounds.width - 0.5);
        mouseY.set((event.clientY - bounds.top) / bounds.height - 0.5);
      }}
    >
      <div className="energy-stream" />
      <div className="energy-stream" />
      <div className="energy-stream" />
      <div className="warrior-canvas">
        <Canvas camera={{ position: [0, 0.95, 5.7], fov: 44 }} dpr={[1, 1.8]}>
          <color attach="background" args={["#050505"]} />
          <ambientLight intensity={0.65} />
          <pointLight position={[0, 2.6, 2.4]} intensity={30} color="#ff4545" />
          <pointLight position={[-4, 1.2, 2]} intensity={12} color="#ffffff" />
          <spotLight position={[2, 5, 5]} angle={0.46} penumbra={0.8} intensity={22} color="#ff4545" />
          <Particles />
          <WarriorModel />
        </Canvas>
      </div>

      <motion.div className="hero-copy" style={{ x: copyX, y: copyY }}>
        <motion.p
          className="section-kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Make AI sound human
        </motion.p>
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.06 }}
        >
          HumanWor
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          Paste AI-written text and turn it into clear, natural, emotionally aware writing in real time.
        </motion.p>
        <motion.a
          className="cta"
          href="#workspace"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Get Started
          <ChevronRight size={18} />
        </motion.a>
      </motion.div>
      <div className="hero-hint">Live humanizer below</div>
    </section>
  );
}
