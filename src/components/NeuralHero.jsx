import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile } from '../hooks/useIsMobile';
import { useReducedMotion } from '../hooks/useReducedMotion';

// WebGL Error Boundary so non-WebGL browsers gracefully fall back
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Custom GLSL Fresnel + harmonic energy-wave shader for the central AI core shell
const coreVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vWave;

  void main() {
    float wave = sin(position.x * 3.8 + uTime * 1.1) *
                 cos(position.y * 3.4 - uTime * 0.9) *
                 sin(position.z * 3.2 + uTime * 0.7);
    vWave = wave;
    vec3 displaced = position + normal * (wave * 0.045);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const coreFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vWave;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.4);
    float mixFactor = clamp(0.5 + 0.5 * vWave + fresnel * 0.35, 0.0, 1.0);
    vec3 color = mix(uColorA, uColorB, mixFactor);
    float alpha = (fresnel * 0.78 + 0.14) * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

function createNeuralGraph(nodeCount, radiusMin, radiusMax, connectionDistance) {
  const positions = [];
  const colors = [];
  const palette = [
    new THREE.Color('#8B5CF6'),
    new THREE.Color('#4F46E5'),
    new THREE.Color('#22D3EE'),
  ];

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nodeCount; i += 1) {
    // Deterministic seeded-style distribution blended with organic jitter
    const t = i / Math.max(1, nodeCount - 1);
    const y = 1 - t * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shellBias = i % 3 === 0 ? 0.88 : 1.0;
    const pseudoRand = Math.abs(Math.sin(i * 12.9898 + 78.233));
    const r = (radiusMin + (radiusMax - radiusMin) * pseudoRand) * shellBias;

    const x = Math.cos(theta) * radiusAtY * r;
    const z = Math.sin(theta) * radiusAtY * r;
    const yy = y * r * 0.92;

    positions.push(new THREE.Vector3(x, yy, z));
    colors.push(palette[i % palette.length].clone());
  }

  const edges = [];
  const linePositions = [];
  const lineColors = [];

  for (let i = 0; i < positions.length; i += 1) {
    let connections = 0;
    for (let j = i + 1; j < positions.length; j += 1) {
      const dist = positions[i].distanceTo(positions[j]);
      if (dist < connectionDistance && connections < 5) {
        edges.push({ from: positions[i], to: positions[j], speed: 0.22 + (edges.length % 7) * 0.055, offset: (edges.length * 0.37) % 1 });
        linePositions.push(
          positions[i].x,
          positions[i].y,
          positions[i].z,
          positions[j].x,
          positions[j].y,
          positions[j].z
        );
        lineColors.push(
          colors[i].r,
          colors[i].g,
          colors[i].b,
          colors[j].r,
          colors[j].g,
          colors[j].b
        );
        connections += 1;
      }
    }
  }

  const nodeGeo = new THREE.BufferGeometry();
  const nodePosArray = new Float32Array(positions.length * 3);
  const nodeColorArray = new Float32Array(positions.length * 3);
  positions.forEach((p, idx) => {
    nodePosArray[idx * 3] = p.x;
    nodePosArray[idx * 3 + 1] = p.y;
    nodePosArray[idx * 3 + 2] = p.z;
    nodeColorArray[idx * 3] = colors[idx].r;
    nodeColorArray[idx * 3 + 1] = colors[idx].g;
    nodeColorArray[idx * 3 + 2] = colors[idx].b;
  });
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePosArray, 3));
  nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColorArray, 3));

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

  return { nodeGeo, lineGeo, edges };
}

function createStarField(count, spreadX, spreadY, spreadZ) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const c1 = new THREE.Color('#8B5CF6');
  const c2 = new THREE.Color('#22D3EE');
  const c3 = new THREE.Color('#CBD5E1');

  for (let i = 0; i < count; i += 1) {
    pos[i * 3] = (Math.random() - 0.5) * spreadX;
    pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
    pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;

    const pick = i % 5 === 0 ? c2 : i % 3 === 0 ? c1 : c3;
    col[i * 3] = pick.r;
    col[i * 3 + 1] = pick.g;
    col[i * 3 + 2] = pick.b;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

function NeuralScene({ isDark, isMobile, reducedMotion, scrollProgressRef }) {
  const groupRef = useRef();
  const coreLatticeRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const signalsRef = useRef();
  const starsRef = useRef();
  const targetRot = useRef({ x: 0, y: 0 });
  const { pointer } = useThree();

  const nodeCount = isMobile ? 34 : 68;
  const starCount = isMobile ? 160 : 380;
  const signalCount = isMobile ? 14 : 32;

  const { nodeGeo, lineGeo, edges } = useMemo(
    () => createNeuralGraph(nodeCount, isMobile ? 1.55 : 1.7, isMobile ? 2.65 : 3.15, isMobile ? 1.48 : 1.58),
    [nodeCount, isMobile]
  );

  const starGeo = useMemo(
    () => createStarField(starCount, isMobile ? 11 : 16, isMobile ? 8 : 10, isMobile ? 7 : 10),
    [starCount, isMobile]
  );

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(isDark ? '#8B5CF6' : '#6D28D9') },
      uColorB: { value: new THREE.Color(isDark ? '#22D3EE' : '#0891B2') },
      uOpacity: { value: isDark ? 0.92 : 0.72 },
    }),
    []
  );

  useEffect(() => {
    coreUniforms.uColorA.value.set(isDark ? '#8B5CF6' : '#6D28D9');
    coreUniforms.uColorB.value.set(isDark ? '#22D3EE' : '#0891B2');
    coreUniforms.uOpacity.value = isDark ? 0.92 : 0.72;
  }, [isDark, coreUniforms]);

  // Traveling synaptic signal pulses along graph edges
  const signalGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(signalCount * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [signalCount]);

  useEffect(() => {
    return () => {
      nodeGeo.dispose();
      lineGeo.dispose();
      starGeo.dispose();
      signalGeo.dispose();
    };
  }, [nodeGeo, lineGeo, starGeo, signalGeo]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      coreUniforms.uTime.value = t;
    }

    const scrollBoost = scrollProgressRef.current * 0.8;

    if (groupRef.current) {
      if (!reducedMotion) {
        targetRot.current.x = pointer.y * 0.22 + scrollBoost * 0.22;
        targetRot.current.y = pointer.x * 0.32 + t * 0.055 + scrollBoost * 0.4;
      } else {
        targetRot.current.x = pointer.y * 0.06;
        targetRot.current.y = pointer.x * 0.08 + 0.35;
      }
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRot.current.x,
        clampedDelta * 2.2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRot.current.y,
        clampedDelta * 2.2
      );
    }

    if (coreLatticeRef.current && !reducedMotion) {
      coreLatticeRef.current.rotation.y = -t * 0.18;
      coreLatticeRef.current.rotation.x = t * 0.11;
    }

    if (innerCoreRef.current && !reducedMotion) {
      const pulse = 1 + Math.sin(t * 1.9) * 0.045;
      innerCoreRef.current.scale.set(pulse, pulse, pulse);
    }

    if (ring1Ref.current && !reducedMotion) {
      ring1Ref.current.rotation.z = t * 0.2;
    }
    if (ring2Ref.current && !reducedMotion) {
      ring2Ref.current.rotation.z = -t * 0.15;
    }
    if (ring3Ref.current && !reducedMotion) {
      ring3Ref.current.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.35) * 0.08;
      ring3Ref.current.rotation.z = t * 0.11;
    }

    if (starsRef.current && !reducedMotion) {
      starsRef.current.rotation.y = t * 0.015;
      starsRef.current.rotation.x = Math.sin(t * 0.06) * 0.03;
    }

    // Update live synaptic pulses traveling along edges
    if (signalsRef.current && edges.length > 0 && !reducedMotion) {
      const attr = signalsRef.current.geometry.attributes.position;
      const arr = attr.array;
      const count = Math.min(signalCount, edges.length);
      for (let i = 0; i < count; i += 1) {
        const edge = edges[(i * 3) % edges.length];
        const progress = (t * edge.speed + edge.offset) % 1;
        arr[i * 3] = edge.from.x + (edge.to.x - edge.from.x) * progress;
        arr[i * 3 + 1] = edge.from.y + (edge.to.y - edge.from.y) * progress;
        arr[i * 3 + 2] = edge.from.z + (edge.to.z - edge.from.z) * progress;
      }
      attr.needsUpdate = true;
    }
  });

  // Shift network gently right on desktop so left typography breathes cleanly
  const sceneOffset = isMobile ? [0, 0.25, -0.5] : [1.45, 0.05, 0];

  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <pointLight position={[5, 4, 5]} intensity={1.8} color="#8B5CF6" />
      <pointLight position={[-5, -3, 3]} intensity={1.5} color="#22D3EE" />

      {/* Depth-based ambient particle field */}
      <points ref={starsRef} geometry={starGeo}>
        <pointsMaterial
          size={isMobile ? 0.032 : 0.028}
          vertexColors
          transparent
          opacity={isDark ? 0.55 : 0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Main Neural Network & AI Core */}
      <group ref={groupRef} position={sceneOffset} scale={isMobile ? 0.82 : 1.0}>
        {/* Energy-wave Fresnel shader outer shell */}
        <mesh>
          <sphereGeometry args={[0.96, isMobile ? 32 : 48, isMobile ? 32 : 48]} />
          <shaderMaterial
            key={`core-${isDark ? 'dark' : 'light'}`}
            vertexShader={coreVertexShader}
            fragmentShader={coreFragmentShader}
            uniforms={coreUniforms}
            transparent
            depthWrite={false}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </mesh>

        {/* Inner glowing AI core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.42, 2]} />
          <meshStandardMaterial
            color={isDark ? '#4F46E5' : '#4338CA'}
            emissive={isDark ? '#8B5CF6' : '#6D28D9'}
            emissiveIntensity={isDark ? 1.55 : 0.75}
            roughness={0.2}
            metalness={0.65}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Wireframe lattice sphere */}
        <mesh ref={coreLatticeRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshBasicMaterial
            color={isDark ? '#22D3EE' : '#0891B2'}
            wireframe
            transparent
            opacity={isDark ? 0.24 : 0.22}
          />
        </mesh>

        {/* Orbital energy rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI * 0.42, 0.25, 0]}>
          <torusGeometry args={[1.56, 0.008, 12, 96]} />
          <meshBasicMaterial
            color={isDark ? '#8B5CF6' : '#6D28D9'}
            transparent
            opacity={isDark ? 0.55 : 0.35}
          />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-Math.PI * 0.36, 0.55, 0]}>
          <torusGeometry args={[1.92, 0.007, 12, 112]} />
          <meshBasicMaterial
            color={isDark ? '#22D3EE' : '#0891B2'}
            transparent
            opacity={isDark ? 0.45 : 0.3}
          />
        </mesh>
        <mesh ref={ring3Ref} rotation={[Math.PI * 0.34, -0.42, 0]}>
          <torusGeometry args={[2.38, 0.005, 12, 128]} />
          <meshBasicMaterial
            color={isDark ? '#4F46E5' : '#4338CA'}
            transparent
            opacity={isDark ? 0.3 : 0.22}
          />
        </mesh>

        {/* Dynamic neural connection lines */}
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial
            key={`lines-${isDark ? 'dark' : 'light'}`}
            vertexColors
            transparent
            opacity={isDark ? 0.28 : 0.24}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
            depthWrite={false}
          />
        </lineSegments>

        {/* Connected neural nodes */}
        <points geometry={nodeGeo}>
          <pointsMaterial
            key={`nodes-${isDark ? 'dark' : 'light'}`}
            size={isMobile ? 0.095 : 0.088}
            vertexColors
            transparent
            opacity={isDark ? 0.92 : 0.85}
            sizeAttenuation
            depthWrite={false}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </points>

        {/* Synaptic data pulses traveling across edges */}
        <points ref={signalsRef} geometry={signalGeo}>
          <pointsMaterial
            key={`signals-${isDark ? 'dark' : 'light'}`}
            size={isMobile ? 0.08 : 0.072}
            color={isDark ? '#E0F2FE' : '#0891B2'}
            transparent
            opacity={isDark ? 0.95 : 0.85}
            sizeAttenuation
            depthWrite={false}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </points>
      </group>
    </>
  );
}

function NeuralFallback({ isDark }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden opacity-75">
      <svg
        viewBox="0 0 600 600"
        className="h-[520px] w-[520px] translate-x-12 md:h-[680px] md:w-[680px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isDark ? '#8B5CF6' : '#6D28D9'} stopOpacity="0.45" />
            <stop offset="55%" stopColor={isDark ? '#22D3EE' : '#0891B2'} stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080812" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="240" fill="url(#coreGlow)" />
        <ellipse cx="300" cy="300" rx="185" ry="70" transform="rotate(-24 300 300)" stroke="#8B5CF6" strokeOpacity="0.4" fill="none" />
        <ellipse cx="300" cy="300" rx="220" ry="88" transform="rotate(32 300 300)" stroke="#22D3EE" strokeOpacity="0.32" fill="none" />
        <circle cx="300" cy="300" r="68" stroke="#8B5CF6" strokeOpacity="0.55" fill="none" />
        <circle cx="300" cy="300" r="14" fill="#22D3EE" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

export default function NeuralHero({ isDark }) {
  const isMobile = useIsMobile(768);
  const reducedMotion = useReducedMotion();
  const scrollProgressRef = useRef(0);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight || 900;
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!webglReady) {
    return <NeuralFallback isDark={isDark} />;
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden="true"
    >
      <CanvasErrorBoundary fallback={<NeuralFallback isDark={isDark} />}>
        <Canvas
          camera={{ position: [0, 0, isMobile ? 6.6 : 6.2], fov: 46 }}
          dpr={isMobile ? [1, 1.35] : [1, 1.8]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          style={{ pointerEvents: 'none' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setWebglReady(false);
              },
              false
            );
          }}
        >
          <NeuralScene
            isDark={isDark}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
