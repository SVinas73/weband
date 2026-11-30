'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Capa WebGL del hero: polvo dorado / bokeh flotando con parallax
 * del mouse. Shader propio, blending aditivo, se pausa fuera de pantalla
 * y se desactiva con `prefers-reduced-motion` o sin WebGL.
 */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uHeight;
  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec3 p = position;
    float t = uTime * aSpeed;
    float h = uHeight;
    p.y = mod(p.y + t * 0.16 + h, h * 2.0) - h;
    p.x += sin(t * 0.55 + aPhase) * 0.14;
    p.z += cos(t * 0.35 + aPhase) * 0.12;
    p.xy += uMouse * (0.06 + (p.z + 1.0) * 0.07);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * uPixelRatio * (95.0 / -mv.z);

    float twinkle = 0.45 + 0.55 * sin(uTime * (0.9 + aSpeed) + aPhase * 6.2831);
    float edge = smoothstep(h, h * 0.7, abs(p.y));
    vAlpha = twinkle * edge;
    vWarm = fract(aPhase * 7.13);
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uColorAlt;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float halo = pow(smoothstep(0.5, 0.0, d), 1.8);
    float core = smoothstep(0.14, 0.0, d);
    vec3 col = mix(mix(uColor, uColorAlt, vWarm), vec3(1.0, 0.98, 0.93), core * 0.8);
    gl_FragColor = vec4(col * (halo * 0.7 + core * 0.6) * vAlpha, (halo * 0.5 + core * 0.4) * vAlpha);
  }
`

/** PRNG determinístico (mulberry32): mismas partículas en cada render. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeParticles(count: number, w: number, h: number) {
  const rand = mulberry32(20261130)
  const positions = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const phases = new Float32Array(count)
  const speeds = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    // más densidad sobre la mitad derecha (la foto)
    const bias = Math.pow(rand(), 0.45)
    positions[i * 3] = (bias * 2 - 1) * w * 1.05
    positions[i * 3 + 1] = (rand() * 2 - 1) * h
    positions[i * 3 + 2] = rand() * 2.2 - 1.2
    scales[i] = rand() < 0.04 ? 2.8 + rand() * 1.6 : 0.9 + rand() * 2
    phases[i] = rand()
    speeds[i] = 0.4 + rand() * 0.8
  }
  return { positions, scales, phases, speeds }
}

function Dust({ count }: { count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const { viewport, gl } = useThree()
  const mouse = useRef(new THREE.Vector2())
  const target = useRef(new THREE.Vector2())

  const { positions, scales, phases, speeds } = useMemo(
    () => makeParticles(count, viewport.width / 2, viewport.height / 2),
    [count, viewport.width, viewport.height],
  )

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uMouse: { value: new THREE.Vector2() },
      uHeight: { value: viewport.height / 2 + 0.2 },
      uColor: { value: new THREE.Color('#f2d3a6') },
      uColorAlt: { value: new THREE.Color('#ffffff') },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    if (!material.current) return
    const u = material.current.uniforms
    u.uTime.value += Math.min(delta, 0.05)
    mouse.current.lerp(target.current, 0.04)
    u.uMouse.value.copy(mouse.current)
    u.uHeight.value = viewport.height / 2 + 0.2
  })

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function HeroDust() {
  const wrap = useRef<HTMLDivElement>(null)
  // Este componente solo se monta en el cliente (dynamic ssr:false)
  const [supported] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && hasWebGL())
  const [count] = useState(() => (window.innerWidth < 768 ? 28 : 110))
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!supported) return
    const t = window.setTimeout(() => setEnabled(true), 700)
    return () => window.clearTimeout(t)
  }, [supported])

  useEffect(() => {
    if (!wrap.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrap}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-[4] transition-opacity duration-[2500ms] ${enabled ? 'opacity-100' : 'opacity-0'}`}
    >
      {enabled && (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={visible ? 'always' : 'never'}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
          style={{ pointerEvents: 'none' }}
        >
          <Dust count={count} />
        </Canvas>
      )}
    </div>
  )
}
