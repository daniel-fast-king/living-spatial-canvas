import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, RoundedBox } from "@react-three/drei";
import { useRef, type MutableRefObject } from "react";
import type { Group, Mesh } from "three";

type Props = { primary: string; second: string; ink: string; progress: MutableRefObject<number> };

function Rig({ primary, second, ink, progress }: Props) {
  const group = useRef<Group>(null);
  const blob = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);

  useFrame((state, d) => {
    const dt = Math.min(d, 0.05);
    const g = group.current;
    if (!g) return;
    const p = progress.current; // 0..1 scroll progress through hero
    const tx = state.pointer.x * 0.5;
    const ty = state.pointer.y * 0.35;
    g.rotation.y += (tx + p * 1.6 - g.rotation.y) * (1 - Math.exp(-4 * dt));
    g.rotation.x += (-ty + p * 0.6 - g.rotation.x) * (1 - Math.exp(-4 * dt));
    g.position.y = p * 1.4;
    const s = 1 - p * 0.35;
    g.scale.setScalar(s);
    if (ring.current) ring.current.rotation.z += dt * 0.5;
    if (blob.current) blob.current.rotation.y += dt * 0.25;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={blob} castShadow>
          <icosahedronGeometry args={[1.05, 24]} />
          <MeshDistortMaterial color={primary} roughness={0.15} metalness={0.1} distort={0.38} speed={1.8} />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[1.2, 0.2, 0]}>
        <torusGeometry args={[1.75, 0.07, 32, 160]} />
        <meshStandardMaterial color={ink} roughness={0.25} metalness={0.8} />
      </mesh>
      <Float speed={3} floatIntensity={1.4}>
        <RoundedBox args={[0.62, 0.8, 0.12]} radius={0.06} position={[1.55, 0.85, 0.3]} rotation={[0.2, -0.5, 0.25]}>
          <meshStandardMaterial color={second} roughness={0.3} />
        </RoundedBox>
      </Float>
      <Float speed={2.4} floatIntensity={1.2}>
        <RoundedBox args={[0.5, 0.66, 0.1]} radius={0.05} position={[-1.6, -0.7, 0.4]} rotation={[-0.2, 0.6, -0.3]}>
          <meshStandardMaterial color={ink} roughness={0.35} metalness={0.3} />
        </RoundedBox>
      </Float>
      <Float speed={4} floatIntensity={2}>
        <mesh position={[-1.25, 1.1, -0.2]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color={second} roughness={0.2} />
        </mesh>
        <mesh position={[1.2, -1.15, 0.2]}>
          <sphereGeometry args={[0.1, 32, 32]} />
          <meshStandardMaterial color={primary} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3DScene(props: Props) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.domElement.parentElement?.parentElement?.setAttribute("data-scene-ready", "true")}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 5, 0]} scale={[10, 10, 1]} />
        <Lightformer intensity={1.2} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
        <Lightformer intensity={1.2} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
      </Environment>
      <Rig {...props} />
    </Canvas>
  );
}
