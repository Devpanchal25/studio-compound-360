import { useLayoutEffect, useMemo } from 'react'
import gsap from 'gsap'
import type { Motion } from './motion'
import { reduced } from './ui'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, useGLTF } from '@react-three/drei'
import { Mesh, MeshBasicMaterial, MeshStandardMaterial, MathUtils, OrthographicCamera } from 'three'
const setup: Record<string, [number, number, number]> = {
  room: [1.08, 6.8, -0.268],
  chair: [0.4, 1.6, -0.003],
  mural: [0.66, 2.2, -0.01],
  handles: [0.78, 2.5, -0.01],
  board: [0.15, 2.6, -0.01],
}
type Props = {
  name: string
  motion: Motion
  story: boolean
  rotate: boolean
  finish?: number
  onReady: (v: boolean) => void
}
function Study({ name, motion, story, rotate, finish: sample, onReady }: Props) {
  const { scene } = useGLTF('/3d/' + name + '.glb?v=93ac606', false, true)
  const [target, width, floor] = setup[name]
  const { camera, size, invalidate, gl, scene: world } = useThree()
  const model = useMemo(() => {
    const group = scene.clone()
    const line = new MeshBasicMaterial({
      color: '#877767',
      wireframe: true,
      transparent: true,
      opacity: 0.23,
    })
    const plaster = new MeshStandardMaterial({ color: '#f3e8d7', roughness: 0.77 })
    const textured = new Map<MeshStandardMaterial, MeshStandardMaterial>()
    const parts: {
      o: Mesh
      x: number
      y: number
      z: number
      layer: number
      finish: Mesh['material']
    }[] = []
    group.traverse((o) => {
      if (o instanceof Mesh) {
        const source = o.material
        if (source instanceof MeshStandardMaterial && source.map && !source.normalMap) {
          let surface = textured.get(source)
          if (!surface) {
            surface = source.clone()
            surface.bumpMap = source.map
            surface.bumpScale = source.name === 'Boucle' ? 0.00065 : 0.00035
            textured.set(source, surface)
          }
          o.material = surface
        }
        o.castShadow = o.receiveShadow = true
        parts.push({
          o,
          x: o.position.x,
          z: o.position.z,
          y: o.position.y,
          layer: Number(o.name[0]),
          finish: o.material,
        })
      }
    })
    const material = (key: string) =>
      parts.find((p) => (p.finish as MeshStandardMaterial).name.startsWith(key))
        ?.finish as MeshStandardMaterial
    const paints = ['Oiled teak', 'Limestone', 'Boucle', 'Limestone'].map((key) =>
      (material(key) || plaster).clone(),
    )
    paints[0].color.set('#f1cfb5')
    paints[2].color.set('#99c6e2')
    paints[2].roughness = 0.95
    paints[3].map = null
    paints[3].color.set('#c0afd9')
    paints[3].roughness = 0.84
    return { group, line, plaster, parts, paints, textured }
  }, [scene])
  useLayoutEffect(() => {
    // Compile the finished room while it is still below the fold. Otherwise
    // the first switch from plaster to timber compiles shaders during a scroll.
    if (story && name === 'room') {
      for (const m of model.textured.values()) if (m.map) gl.initTexture(m.map)
      void gl.compileAsync(model.group, camera, world)
    }
  }, [camera, gl, model, name, story, world])
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => onReady(true))
    return () => cancelAnimationFrame(frame)
  }, [onReady])
  useLayoutEffect(() => {
    if (sample === undefined) return
    const wall = model.parts.find((p) => p.layer === 1 && p.z < -1.5 && p.x > 0)
    if (!wall) return
    wall.o.material = model.paints[sample]
    invalidate()
    if (reduced()) return
    const tl = gsap.fromTo(
      wall.o.position,
      { z: wall.z - 0.09 },
      { z: wall.z, duration: 0.5, ease: 'power2.out', onUpdate: invalidate },
    )
    return () => {
      tl.kill()
    }
  }, [model, sample, invalidate])
  useLayoutEffect(() => {
    const cam = camera as OrthographicCamera
    const baseZoom = Math.min(size.width, size.height * 1.11) / width
    const smooth = MathUtils.smoothstep
    const still = reduced()
    function draw(value: number) {
      const p = still ? 0.5 : value
      cam.zoom = baseZoom
      if (!story) {
        // The parts meet at the centre of the viewport. Scrubbing back
        // separates them along the same path without starting a new tween.
        const open = 1 - smooth(p, 0.06, 0.48)
        const turn = p - 0.5
        model.group.rotation.y = turn * (name === 'room' ? 0.85 : name === 'board' ? -1.55 : 1.35)
        cam.zoom *= 1 - open * 0.15
        model.parts.forEach(({ o, x, y, z }, i) => {
          if (name === 'chair') {
            const pad = /Cushion|Piping/.test(o.name)
            o.position.x = x + Math.sign(x) * open * 0.15
            o.position.y = y + (pad ? (y > 0.5 ? 0.28 : 0.17) * open : 0)
          } else if (name === 'mural') {
            o.position.z = z + (0.13 + (i % 7) * 0.085) * open
            o.position.x = x * (1 + 0.24 * open)
          } else if (name === 'handles' && z > 0.01) {
            o.position.x = x * (1 + 0.56 * open)
            o.position.z = z + (z > 0.08 ? 0.42 : 0.18) * open
          } else if (name === 'board') {
            o.position.y = y * (1 + 1.8 * open)
            o.position.x = x * (1 + 0.25 * open)
          }
        })
      } else if (name === 'chair') {
        const spread = smooth(p, 0.1, 0.28) * (1 - smooth(p, 0.34, 0.47))
        const detail = smooth(p, 0.34, 0.49) * (1 - smooth(p, 0.55, 0.67))
        const cloth = smooth(p, 0.54, 0.69) * (1 - smooth(p, 0.76, 0.91))
        const turn = 0.54 + 0.5 * Math.sin(p * Math.PI) + 0.22 * detail
        cam.zoom *= 1 - 0.37 * spread + 2.2 * detail + 0.94 * cloth
        cam.position.set(9 * Math.sin(turn), 3.25 - 1.25 * detail + 2.3 * cloth, 9 * Math.cos(turn))
        cam.lookAt(
          0.395 * detail + 0.09 * cloth,
          0.43 + 0.2 * spread + 0.096 * detail + 0.06 * cloth,
          0.19 * detail + 0.15 * cloth,
        )
        for (const { o, x, y, z } of model.parts) {
          const pad = /Cushion|Piping/.test(o.name)
          o.position.set(
            x + Math.sign(x) * spread * (o.name.includes('Pin') ? 0.48 : 0.3),
            y + (pad ? (y > 0.5 ? 0.62 : 0.36) * spread + 0.095 * cloth : 0),
            z + (pad ? (y > 0.5 ? -0.2 : 0.21) * spread : 0),
          )
        }
      } else {
        cam.position.set(6.5 - 8 * p, 7 - 4.75 * p, 10)
        cam.lookAt(0, target, 0)
        cam.zoom *= 0.94 + 0.13 * p + 0.22 * smooth(p, 0.66, 1)
        for (const { o, y, layer, finish } of model.parts) {
          const k = smooth(p, [0, 0.09, 0.28, 0.56][layer], [0.1, 0.26, 0.46, 0.735][layer])
          o.visible = layer < 2 || k > 0
          o.position.y = y + (layer > 1 ? (1 - k) * (0.34 + layer * 0.12) : 0)
          o.material =
            p < 0.12 + 0.062 * layer
              ? model.line
              : p < 0.32 + 0.075 * layer
                ? model.plaster
                : finish
        }
      }
      cam.updateProjectionMatrix()
      invalidate()
    }
    motion.draw = draw
    draw(motion.value)
    return () => {
      motion.draw = undefined
    }
  }, [model, width, motion, story, size, camera, target, invalidate, name])
  useLayoutEffect(
    () => () => {
      model.paints.forEach((m) => m.dispose())
      model.textured.forEach((m) => m.dispose())
      model.line.dispose()
      model.plaster.dispose()
    },
    [model],
  )
  return (
    <>
      <Environment files="/3d/studio.exr?v=93ac606" environmentIntensity={0.38} />
      <ambientLight intensity={0.36} />
      <directionalLight position={[4, 2, 4]} intensity={1.35} color="#ffe4c5" />
      <directionalLight
        position={[-2.5, 6, 3]}
        intensity={2.05}
        color="#ffe8ce"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={name === 'room' ? -4 : -2}
        shadow-camera-right={name === 'room' ? 4 : 2}
        shadow-camera-top={name === 'room' ? 4 : 2}
        shadow-camera-bottom={name === 'room' ? -4 : -2}
        shadow-camera-near={0.5}
        shadow-camera-far={14}
        shadow-radius={4}
        shadow-bias={-0.00015}
        shadow-normalBias={name === 'chair' ? 0.0015 : 0.004}
      />
      <primitive object={model.group} dispose={null} />
      <mesh position={[0, floor, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.12} />
      </mesh>
      {rotate && (
        <OrbitControls
          makeDefault
          target={[0, story ? 0.43 : target, 0]}
          enablePan={false}
          enableZoom={false}
          minPolarAngle={0.15}
          maxPolarAngle={1.52}
        />
      )}
    </>
  )
}
export default function Viewer(props: Props) {
  return (
    <div className="live">
      <Canvas
        shadows="percentage"
        orthographic
        frameloop="demand"
        dpr={[1, innerWidth < 800 ? 1.45 : 1.25]}
        camera={{ position: props.name === 'board' ? [3, 9, 4] : [4, 4, 8], near: 0.01, far: 80 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Study {...props} />
      </Canvas>
    </div>
  )
}
