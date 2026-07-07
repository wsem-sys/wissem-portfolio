"use client";

import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec3 p = position;
    float wave = sin(p.y * 6.0 + uTime * 1.6)
               * sin(p.x * 5.0 - uTime * 1.2)
               * sin(p.z * 4.0 + uTime * 0.8);
    p += normal * wave * 0.05;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), 2.2);
    float pulse = 0.85 + 0.15 * sin(uTime * 2.0);
    vec3 color = mix(uColorA, uColorB, fresnel) * pulse;
    float alpha = clamp(0.08 + fresnel * 0.9, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

/** Sphère d’énergie : fresnel holographique + ondulations de surface. */
function EnergySphere() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#1d4ed8") },
      uColorB: { value: new THREE.Color("#22d3ee") },
    }),
    [],
  );

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[1.05, 96, 96]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/** Noyau IA complet : sphère, cages filaires, anneaux orbitaux, particules. */
function Core() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const wireInner = useRef<THREE.Mesh>(null);
  const wireOuter = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Le groupe s’oriente doucement vers le curseur.
    if (group.current) {
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * -0.3,
        0.06,
      );
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        state.pointer.x * 0.5,
        0.06,
      );
    }
    if (inner.current) inner.current.rotation.y += delta * 0.25;
    if (wireInner.current) {
      wireInner.current.rotation.y += delta * 0.18;
      wireInner.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }
    if (wireOuter.current) {
      wireOuter.current.rotation.y -= delta * 0.12;
      wireOuter.current.rotation.z += delta * 0.05;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.3;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.22;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <group ref={inner}>
          <EnergySphere />
          {/* Noyau lumineux central */}
          <mesh>
            <sphereGeometry args={[0.4, 32, 32]} />
            <meshBasicMaterial
              color="#9be7ff"
              transparent
              opacity={0.9}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Cages géodésiques */}
        <mesh ref={wireInner}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={wireOuter}>
          <icosahedronGeometry args={[1.85, 0]} />
          <meshBasicMaterial
            color="#6366f1"
            wireframe
            transparent
            opacity={0.14}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Anneaux orbitaux */}
        <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.15, 0.012, 8, 160]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={ringB} rotation={[-Math.PI / 2.6, 0.4, 0]}>
          <torusGeometry args={[2.5, 0.008, 8, 160]} />
          <meshBasicMaterial
            color="#818cf8"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Poussière d’étoiles autour du noyau */}
        <Sparkles
          count={110}
          scale={5.5}
          size={1.6}
          speed={0.35}
          opacity={0.55}
          color="#7dd3fc"
        />
      </Float>
    </group>
  );
}

/**
 * Canvas du cœur holographique. Le rendu est suspendu (`frameloop="never"`)
 * dès que le hero sort de l’écran pour économiser le GPU.
 */
export default function HeroCore() {
  const wrapper = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapper, { amount: 0.05 });

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Core />
      </Canvas>
    </div>
  );
}
